import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import { getSiteSettings, getProjects } from "@/lib/firestore";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore PCDA's development projects in Sugarr Village, Madang — from agriculture to education and community infrastructure.",
};

export default async function ProjectsPage() {
  const [settings, projects] = await Promise.all([
    getSiteSettings(),
    getProjects(),
  ]);

  return (
    <>
      <Navbar logoUrl={settings.logoUrl} siteName={settings.siteName} />

      <PageHero
        title="Our Projects"
        subtitle="Sustainable development work across Sugarr Village and the wider Panagu community."
        label="What We Do"
      />

      {/* Projects Grid */}
      <section className="py-20 lg:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {projects.length > 0 ? (
            <>
              <p className="section-label mb-10">
                {projects.length} Project{projects.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </>
          ) : (
            <div className="py-24 text-center">
              <p className="font-display text-2xl text-forest-800 mb-4">
                Projects Coming Soon
              </p>
              <p className="font-body text-stone-500">
                We&apos;re currently documenting our work. Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        heading="Support Our Work"
        subheading="Every project is powered by community. Get involved and help us grow."
        ctaLabel="Get in Touch"
        ctaHref="/contact"
        variant="forest"
      />

      <Footer settings={settings} />
    </>
  );
}
