import Image from "next/image";
import Link from "next/link";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  overlay?: "dark" | "medium" | "light";
  height?: "full" | "large" | "medium";
}

export default function HeroSection({
  title,
  subtitle,
  imageUrl,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  overlay = "medium",
  height = "full",
}: HeroSectionProps) {
  const overlayClass = {
    dark: "bg-black/60",
    medium: "bg-black/45",
    light: "bg-black/25",
  }[overlay];

  const heightClass = {
    full: "min-h-screen",
    large: "min-h-[85vh]",
    medium: "min-h-[60vh]",
  }[height];

  return (
    <section className={`relative ${heightClass} flex items-center texture-overlay`}>
      {/* Background image */}
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-forest-900 via-forest-800 to-earth-900" />
      )}

      {/* Overlay */}
      <div className={`absolute inset-0 ${overlayClass}`} />

      {/* Gradient fade at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          <p className="section-label text-sand-300 mb-4 animate-fade-up">
            Panagu Community Development Association
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-fade-up animate-fade-up-delay-1">
            {title}
          </h1>
          {subtitle && (
            <p className="font-body text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-xl animate-fade-up animate-fade-up-delay-2">
              {subtitle}
            </p>
          )}
          {(ctaLabel || secondaryCtaLabel) && (
            <div className="flex flex-wrap gap-4 animate-fade-up animate-fade-up-delay-3">
              {ctaLabel && ctaHref && (
                <Link href={ctaHref} className="btn-earth">
                  {ctaLabel}
                </Link>
              )}
              {secondaryCtaLabel && secondaryCtaHref && (
                <Link
                  href={secondaryCtaHref}
                  className="inline-flex items-center gap-2 border-2 border-white/50 text-white px-6 py-3 font-body font-semibold text-sm tracking-wide uppercase transition-all duration-200 hover:border-white hover:bg-white/10"
                >
                  {secondaryCtaLabel}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      {height === "full" && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-9 rounded-full border-2 border-white/40 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      )}
    </section>
  );
}
