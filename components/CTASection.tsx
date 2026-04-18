import Link from "next/link";

interface CTASectionProps {
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  variant?: "forest" | "earth" | "light";
}

export default function CTASection({
  heading = "Ready to Make a Difference?",
  subheading = "Get involved with the Panagu community and support sustainable development in Madang.",
  ctaLabel = "Contact Us",
  ctaHref = "/contact",
  variant = "forest",
}: CTASectionProps) {
  const bgClass = {
    forest: "bg-forest-800",
    earth: "bg-earth-700",
    light: "bg-sand-100 border-t border-sand-200",
  }[variant];

  const textClass = {
    forest: "text-white",
    earth: "text-white",
    light: "text-forest-900",
  }[variant];

  const subClass = {
    forest: "text-forest-200",
    earth: "text-earth-100",
    light: "text-stone-600",
  }[variant];

  return (
    <section className={`${bgClass} py-20 lg:py-28`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 ${textClass}`}>
          {heading}
        </h2>
        <p className={`font-body text-lg leading-relaxed mb-10 max-w-xl mx-auto ${subClass}`}>
          {subheading}
        </p>
        <Link
          href={ctaHref}
          className={
            variant === "light"
              ? "btn-primary"
              : "inline-flex items-center gap-2 bg-white text-forest-800 px-8 py-4 font-body font-semibold text-sm tracking-wide uppercase transition-all duration-200 hover:bg-sand-100 hover:shadow-lg active:scale-95"
          }
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
