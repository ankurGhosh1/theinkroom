import {
  ArrowsPointingOutIcon,
  ChatBubbleLeftRightIcon,
  CloudIcon,
  EyeIcon,
  FilmIcon,
  FireIcon,
  HeartIcon,
  LightBulbIcon,
  MoonIcon,
  PaintBrushIcon,
  PencilIcon,
  ShieldCheckIcon,
  SparklesIcon,
  Square2StackIcon,
  SunIcon,
  SwatchIcon,
  UserIcon,
} from "@heroicons/react/24/solid";
import { siteConfig, whatsappLink } from "@/data/site";

type Service = (typeof siteConfig.pricing.services)[number];

// Keyed by the icon names in siteConfig.pricing.services, so a name with no
// matching icon fails the type check.
const icons: Record<Service["icon"], typeof LightBulbIcon> = {
  ArrowsPointingOutIcon,
  ChatBubbleLeftRightIcon,
  CloudIcon,
  EyeIcon,
  FilmIcon,
  FireIcon,
  HeartIcon,
  LightBulbIcon,
  MoonIcon,
  PaintBrushIcon,
  PencilIcon,
  ShieldCheckIcon,
  SparklesIcon,
  Square2StackIcon,
  SunIcon,
  SwatchIcon,
  UserIcon,
};

function priceText(service: Service) {
  return service.fromPrice === null
    ? service.priceLabel
    : `From ₹${service.fromPrice.toLocaleString("en-IN")}`;
}

/**
 * Starting prices by style, from siteConfig.pricing.services. Card type and
 * colours follow the homepage "Why Choose The Ink Room?" cards; the card shell
 * matches RecentPieces and the icon tile matches Benefits.
 */
export const ServicePricing = () => {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {siteConfig.pricing.services.map((service, i) => {
        const Icon = icons[service.icon];
        return (
          <li
            key={service.slug}
            className="relative flex flex-col bg-neutral-900 border border-neutral-800 rounded-2xl p-6"
          >
            <span
              aria-hidden="true"
              className="absolute top-5 right-6 font-serif font-bold text-sm text-neutral-700"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex items-center justify-center flex-shrink-0 bg-red-600 rounded-md w-11 h-11 mb-5">
              <Icon className="w-7 h-7 text-white" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-serif font-bold text-neutral-100 mb-3">
              {service.title}
            </h3>
            <p className="text-neutral-400 leading-relaxed mb-6">
              {service.description}
            </p>
            <div className="mt-auto flex items-center justify-between gap-4 border-t border-neutral-800 pt-5">
              <p className="text-neutral-100 font-bold">{priceText(service)}</p>
              <a
                id={`wa-pricing-${service.slug}`}
                href={whatsappLink(`Hi, I'd like to book ${service.bookAs}.`)}
                target="_blank"
                rel="noopener"
                aria-label={`Book ${service.bookAs} on WhatsApp`}
                className="px-5 py-2 text-neutral-200 border border-neutral-700 hover:border-red-600 hover:text-red-500 transition-colors rounded-md"
              >
                Book
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
