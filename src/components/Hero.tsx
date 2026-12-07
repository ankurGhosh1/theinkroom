"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// The two photos are the same shot at different resolutions. They line up
// only if both layers (and the canvas) use the same fit and position.
const FOCUS = { x: 0.5, y: 0.25 };
const objectPosition = `${FOCUS.x * 100}% ${FOCUS.y * 100}%`;
const ALT = "Soniya, tattoo artist in Kolkata, at The Ink Room in Behala";

const BRUSH = 220; // circle diameter, CSS px
const FOLLOW_MS = 70; // easing time constant toward the pointer
const DRY_MS = 250; // trail fade time constant (~2% left after 1 s)
const TRAIL_LIFE_MS = 1200; // after this the trail is cleared outright
const HEAD_IN_MS = 150;
const HEAD_OUT_MS = 400;
const SPACING = BRUSH * 0.1; // distance between trail stamps
const MAX_DPR = 2;

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colourRef = useRef<HTMLImageElement>(null);
  const [bwLoaded, setBwLoaded] = useState(false);
  const [colourLoaded, setColourLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const colour = colourRef.current;
    if (!colourLoaded || reducedMotion || !section || !canvas || !colour) return;
    return startColourReveal(section, canvas, colour);
  }, [colourLoaded, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Black-and-white base, colour on top. The colour photo only starts
          loading once the black-and-white one (the LCP image) is in. */}
      <div className="absolute inset-0 z-0 bg-neutral-950">
        <Image
          src="/img/soniyabw.png"
          alt={ALT}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition }}
          onLoad={() => setBwLoaded(true)}
          onError={() => setBwLoaded(true)}
        />
        {bwLoaded && (
          <Image
            ref={colourRef}
            src="/img/soniya.png"
            alt=""
            aria-hidden
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover opacity-0 motion-reduce:opacity-100"
            style={{ objectPosition }}
            onLoad={() => setColourLoaded(true)}
          />
        )}
        <canvas
          ref={canvasRef}
          aria-hidden
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Gradient overlay — dark top (behind navbar) + dark bottom */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-neutral-950/90 via-neutral-950/50 to-neutral-950/90" />

      {/* Content: centred on small screens; from lg up it sits in a left
          column lined up with the navbar logo, leaving her face on the right. */}
      <div className="relative z-20 w-full px-6 lg:container lg:mx-auto xl:px-1">
        <div className="text-center max-w-4xl mx-auto lg:text-left lg:mx-0 lg:max-w-2xl">
          <p className="text-red-500 uppercase tracking-widest text-sm font-bold mb-6">
            Behala · Kolkata
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-serif font-bold text-white leading-tight mb-6">
            Tattoo Artist
            <br />
            in Kolkata
          </h1>
          <p className="text-neutral-300 text-lg md:text-xl mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Every tattoo by Soniya, designed from scratch for you. One studio in
            Behala, by appointment.
          </p>
          <a
            href="https://wa.me/8961248160?text=Hey%20I%20need%20a%20tattoo"
            target="_blank"
            rel="noopener"
            className="inline-block px-10 py-4 text-lg font-medium text-white bg-red-600 hover:bg-red-700 transition-colors rounded-md"
          >
            Connect on WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce motion-reduce:animate-none">
        <svg
          className="w-6 h-6 text-neutral-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
};

/**
 * Colour reveal: scroll fades the whole colour photo in; mouse or finger
 * paints colour through a soft circle whose trail dries back to black and
 * white. Returns a cleanup function.
 */
function startColourReveal(
  section: HTMLElement,
  canvas: HTMLCanvasElement,
  colour: HTMLImageElement,
) {
  const ctx = canvas.getContext("2d");
  const trail = document.createElement("canvas");
  const tctx = trail.getContext("2d");
  const stamp = document.createElement("canvas");
  const sctx = stamp.getContext("2d");

  // Device px per CSS px for the canvases, and the cover-fit of the photo in
  // canvas px (same maths as CSS object-fit: cover + object-position).
  let scale = 1;
  let cover = { x: 0, y: 0, w: 0, h: 0 };
  let size = 0; // stamp size in canvas px
  let gradient: CanvasGradient | null = null;
  // True pixel size of the served colour file. naturalWidth is corrected for
  // the srcset density, so it understates it.
  let srcW = 0;
  let srcH = 0;

  const layout = () => {
    if (!ctx || !tctx || !sctx) return;
    const w = section.clientWidth;
    const h = section.clientHeight;
    const iw = colour.naturalWidth;
    const ih = colour.naturalHeight;
    if (!w || !h || !iw || !ih) return;
    // No point rendering the canvas finer than the photo itself.
    const cssPerImagePx = Math.max(w / (srcW || iw), h / (srcH || ih));
    scale = Math.min(window.devicePixelRatio || 1, MAX_DPR, Math.max(1, 1 / cssPerImagePx));
    canvas.width = trail.width = Math.round(w * scale);
    canvas.height = trail.height = Math.round(h * scale);
    const s = Math.max(canvas.width / iw, canvas.height / ih);
    cover = {
      w: iw * s,
      h: ih * s,
      x: (canvas.width - iw * s) * FOCUS.x,
      y: (canvas.height - ih * s) * FOCUS.y,
    };
    size = Math.ceil(BRUSH * scale);
    stamp.width = stamp.height = size;
    const r = size / 2;
    gradient = sctx.createRadialGradient(r, r, 0, r, r, r);
    gradient.addColorStop(0, "rgba(0,0,0,1)");
    gradient.addColorStop(0.4, "rgba(0,0,0,0.95)");
    gradient.addColorStop(0.7, "rgba(0,0,0,0.55)");
    gradient.addColorStop(0.88, "rgba(0,0,0,0.18)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    trailEmpty = true;
  };

  // Draw a soft-edged circle of the colour photo centred on (x, y) CSS px.
  const paint = (target: CanvasRenderingContext2D, x: number, y: number, alpha = 1) => {
    if (!sctx || !gradient) return;
    const sx = Math.round(x * scale - size / 2);
    const sy = Math.round(y * scale - size / 2);
    sctx.globalCompositeOperation = "source-over";
    sctx.clearRect(0, 0, size, size);
    sctx.drawImage(colour, cover.x - sx, cover.y - sy, cover.w, cover.h);
    sctx.globalCompositeOperation = "destination-in";
    sctx.fillStyle = gradient;
    sctx.fillRect(0, 0, size, size);
    target.globalAlpha = alpha;
    target.drawImage(stamp, sx, sy);
    target.globalAlpha = 1;
  };

  // Pointer state. Client coords are stored; hero-local coords are worked out
  // once per frame so the circle stays under a resting cursor while scrolling.
  let active = false;
  let clientX = 0;
  let clientY = 0;
  let pos = { x: 0, y: 0 };
  let lastStamp = { x: 0, y: 0 };
  let headAlpha = 0;
  let trailEmpty = true;
  let lastTrailAt = 0;
  let opacity = -1;

  let raf = 0;
  let last = 0;
  let onScreen = false;

  const tick = (now: number) => {
    raf = 0;
    const dt = Math.min(now - (last || now), 50);
    last = now;
    const rect = section.getBoundingClientRect();

    // Scroll: 0 at the top, 1 once half the hero has scrolled out of view.
    const p = Math.min(Math.max(-rect.top / (rect.height * 0.5), 0), 1);
    if (p !== opacity) {
      opacity = p;
      colour.style.opacity = String(p);
    }

    if (!ctx || !tctx || !gradient) return;
    let busy = false;

    // Ease toward the pointer.
    const tx = clientX - rect.left;
    const ty = clientY - rect.top;
    if (active && headAlpha === 0) {
      pos = { x: tx, y: ty };
      lastStamp = { ...pos };
    } else {
      const k = 1 - Math.exp(-dt / FOLLOW_MS);
      pos.x += (tx - pos.x) * k;
      pos.y += (ty - pos.y) * k;
      if (Math.hypot(tx - pos.x, ty - pos.y) < 0.5) pos = { x: tx, y: ty };
      else busy = active;
    }

    // Head fades in on enter, out on leave.
    const headTarget = active ? 1 : 0;
    if (headAlpha !== headTarget) {
      const step = dt / (active ? HEAD_IN_MS : HEAD_OUT_MS);
      headAlpha = active ? Math.min(1, headAlpha + step) : Math.max(0, headAlpha - step);
      busy = true;
    }

    // Trail: dry what is there, then lay new paint along the path moved.
    if (!trailEmpty) {
      if (now - lastTrailAt > TRAIL_LIFE_MS) {
        tctx.clearRect(0, 0, trail.width, trail.height);
        trailEmpty = true;
      } else {
        tctx.globalCompositeOperation = "destination-out";
        tctx.fillStyle = `rgba(0,0,0,${1 - Math.exp(-dt / DRY_MS)})`;
        tctx.fillRect(0, 0, trail.width, trail.height);
        tctx.globalCompositeOperation = "source-over";
        busy = true;
      }
    }
    if (headAlpha > 0) {
      const dist = Math.hypot(pos.x - lastStamp.x, pos.y - lastStamp.y);
      if (dist >= SPACING) {
        const steps = Math.floor(dist / SPACING);
        for (let i = 1; i <= steps; i++) {
          const f = (i * SPACING) / dist;
          paint(
            tctx,
            lastStamp.x + (pos.x - lastStamp.x) * f,
            lastStamp.y + (pos.y - lastStamp.y) * f,
            headAlpha,
          );
        }
        const f = (steps * SPACING) / dist;
        lastStamp = {
          x: lastStamp.x + (pos.x - lastStamp.x) * f,
          y: lastStamp.y + (pos.y - lastStamp.y) * f,
        };
        trailEmpty = false;
        lastTrailAt = now;
        busy = true;
      }
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!trailEmpty) ctx.drawImage(trail, 0, 0);
    if (headAlpha > 0) paint(ctx, pos.x, pos.y, headAlpha);

    // Keep going only while something is still moving or drying.
    if (busy) request();
    else last = 0;
  };

  const request = () => {
    if (!raf && onScreen) raf = requestAnimationFrame(tick);
  };

  const point = (x: number, y: number) => {
    clientX = x;
    clientY = y;
    active = true;
    request();
  };
  const release = () => {
    active = false;
    request();
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== "touch") point(e.clientX, e.clientY);
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType !== "touch") release();
  };
  const onTouch = (e: TouchEvent) => {
    const t = e.touches[0];
    if (t) point(t.clientX, t.clientY);
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (e.touches.length === 0) release();
  };
  const onScroll = () => request();
  const onRelayout = () => {
    layout();
    request();
  };
  const onColourLoad = () => {
    onRelayout();
    const probe = new window.Image(); // the DOM Image, not next/image
    probe.src = colour.currentSrc || colour.src;
    probe.decode().then(() => {
      srcW = probe.naturalWidth;
      srcH = probe.naturalHeight;
      onRelayout();
    }, () => {});
  };
  onColourLoad();

  const passive = { passive: true } as const;
  section.addEventListener("pointermove", onPointerMove, passive);
  section.addEventListener("pointerleave", onPointerLeave, passive);
  section.addEventListener("touchstart", onTouch, passive);
  section.addEventListener("touchmove", onTouch, passive);
  section.addEventListener("touchend", onTouchEnd, passive);
  section.addEventListener("touchcancel", onTouchEnd, passive);
  colour.addEventListener("load", onColourLoad); // a new srcset candidate

  const resize = new ResizeObserver(onRelayout);
  resize.observe(section);

  // Stop all work while the hero is off screen.
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) {
      window.addEventListener("scroll", onScroll, passive);
      request();
    } else {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      active = false;
      headAlpha = 0;
      tctx?.clearRect(0, 0, trail.width, trail.height);
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      trailEmpty = true;
      // Scrolled past: full colour. Below the fold (rare): black and white.
      opacity = entry.boundingClientRect.top < 0 ? 1 : 0;
      colour.style.opacity = String(opacity);
    }
  });
  visibility.observe(section);

  return () => {
    visibility.disconnect();
    resize.disconnect();
    window.removeEventListener("scroll", onScroll);
    section.removeEventListener("pointermove", onPointerMove);
    section.removeEventListener("pointerleave", onPointerLeave);
    section.removeEventListener("touchstart", onTouch);
    section.removeEventListener("touchmove", onTouch);
    section.removeEventListener("touchend", onTouchEnd);
    section.removeEventListener("touchcancel", onTouchEnd);
    colour.removeEventListener("load", onColourLoad);
    if (raf) cancelAnimationFrame(raf);
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    colour.style.opacity = "";
  };
}
