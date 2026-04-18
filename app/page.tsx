import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import { getSiteSettings, getProjects } from "@/lib/firestore";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: settings.seoTitle || "PCDA — Panagu Community Development Association",
    description: settings.seoDescription,
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: settings.heroImage ? [settings.heroImage] : [],
    },
  };
}

export default async function HomePage() {
  const [settings, projects] = await Promise.all([
    getSiteSettings(),
    getProjects(),
  ]);

  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <Navbar logoUrl={settings.logoUrl} siteName={settings.siteName} />

      {/* Hero */}
      <HeroSection
        title={settings.heroTitle}
        subtitle={settings.heroSubtitle}
        imageUrl={settings.heroImage}
        ctaLabel="Our Projects"
        ctaHref="/projects"
        secondaryCtaLabel="Learn About Us"
        secondaryCtaHref="/about"
        height="full"
      />

      {/* About Preview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div>
              <p className="section-label mb-4">Who We Are</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900 mb-6 leading-tight">
                Community-Led Development in Madang
              </h2>
              <p className="font-body text-base lg:text-lg text-stone-600 leading-relaxed mb-6">
                {settings.aboutPreviewText}
              </p>
              <blockquote className="border-l-4 border-earth-500 pl-5 mb-8">
                <p className="font-display text-xl italic text-forest-800">
                  &ldquo;{settings.motto}&rdquo;
                </p>
              </blockquote>
              <Link href="/about" className="btn-primary">
                Our Story
              </Link>
            </div>

            {/* Stats / Visual Block */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "PNG", label: "Papua New Guinea", icon: "🌏" },
                { number: "Madang", label: "Province", icon: "📍" },
                { number: "Sugarr", label: "Village, Sumgilbar LLG", icon: "🏡" },
                { number: "2+", label: "Leaders dedicated to change", icon: "🤝" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-sand-50 border border-sand-200 p-6 flex flex-col"
                >
                  <span className="text-3xl mb-3">{stat.icon}</span>
                  <span className="font-display text-2xl font-bold text-forest-800 mb-1">
                    {stat.number}
                  </span>
                  <span className="font-body text-xs text-stone-500 uppercase tracking-wide">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      {featuredProjects.length > 0 && (
        <section className="py-20 lg:py-28 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <p className="section-label mb-3">Our Work</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900">
                  Featured Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="btn-outline shrink-0 self-start sm:self-auto"
              >
                All Projects
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mission Strip */}
      <section className="py-16 lg:py-20 bg-forest-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 text-center">
            {[
              {
                icon: "🌱",
                title: "Sustainable Growth",
                body: "Building long-term self-reliance through agriculture, education, and community infrastructure.",
              },
              {
                icon: "🤲",
                title: "Community First",
                body: "Every decision is made with and for the people of Sugarr Village and the Panagu community.",
              },
              {
                icon: "📚",
                title: "Education & Skills",
                body: "Investing in the next generation through schooling, training, and knowledge sharing.",
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-4xl mb-4">{item.icon}</span>
                <h3 className="font-display text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-forest-200 leading-relaxed max-w-xs">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        heading="Join the Movement"
        subheading="Support the Panagu community's vision of prosperity through self-reliance."
        ctaLabel="Get in Touch"
        ctaHref="/contact"
        variant="earth"
      />

      <Footer settings={settings} />
    </>
  );
}
