import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  label?: string;
}

export default function PageHero({ title, subtitle, imageUrl, label }: PageHeroProps) {
  return (
    <section className="relative min-h-[50vh] flex items-end pb-16 pt-32">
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
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {label && (
          <p className="section-label text-sand-300 mb-3">{label}</p>
        )}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-lg text-white/75 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
