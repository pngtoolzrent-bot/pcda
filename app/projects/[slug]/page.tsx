import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectVideo from "@/components/ProjectVideo";
import CTASection from "@/components/CTASection";
import { getSiteSettings, getProjectBySlug, getProjects } from "@/lib/firestore";

export const revalidate = 60;

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.tagline || project.description?.slice(0, 160),
    openGraph: {
      title: project.title,
      description: project.tagline,
      images: project.featuredImage ? [project.featuredImage] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const [settings, project] = await Promise.all([
    getSiteSettings(),
    getProjectBySlug(params.slug),
  ]);

  if (!project) notFound();

  return (
    <>
      <Navbar logoUrl={settings.logoUrl} siteName={settings.siteName} />

      {/* Project Hero */}
      <section className="relative min-h-[70vh] flex items-end pb-16 pt-32">
        {project.featuredImage ? (
          <Image
            src={project.featuredImage}
            alt={project.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-forest-900 to-earth-900" />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-body mb-6 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Projects
          </Link>
          <p className="section-label text-sand-300 mb-3">Project</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 max-w-3xl">
            {project.title}
          </h1>
          {project.tagline && (
            <p className="font-body text-lg text-white/75 max-w-2xl leading-relaxed">
              {project.tagline}
            </p>
          )}
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Description */}
            <div className="lg:col-span-2">
              <p className="section-label mb-4">Overview</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest-900 mb-6">
                About This Project
              </h2>
              <div className="prose-pcda">
                {project.description?.split("\n").map((para, i) =>
                  para.trim() ? <p key={i}>{para}</p> : null
                )}
              </div>
            </div>

            {/* Impact Sidebar */}
            {project.impact && project.impact.length > 0 && (
              <div>
                <div className="bg-sand-50 border border-sand-200 p-6 sticky top-24">
                  <p className="section-label mb-5 text-earth-700">Impact</p>
                  <ul className="space-y-3">
                    {project.impact.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="w-5 h-5 rounded-full bg-forest-700 flex items-center justify-center shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className="font-body text-sm text-stone-700 leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.images && project.images.length > 0 && (
        <ProjectGallery images={project.images} title={project.title} />
      )}

      {/* Video */}
      {project.videoUrl && <ProjectVideo url={project.videoUrl} />}

      {/* CTA */}
      <CTASection
        heading="Want to Support This Project?"
        subheading="Reach out to PCDA to learn how you can get involved."
        ctaLabel="Contact Us"
        ctaHref="/contact"
        variant="forest"
      />

      <Footer settings={settings} />
    </>
  );
}
