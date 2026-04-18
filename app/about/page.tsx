import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import LeadersSection from "@/components/LeadersSection";
import CTASection from "@/components/CTASection";
import { getSiteSettings } from "@/lib/firestore";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the Panagu Community Development Association — our mission, leadership, and commitment to Sugarr Village, Madang.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <Navbar logoUrl={settings.logoUrl} siteName={settings.siteName} />

      <PageHero
        title="About PCDA"
        subtitle="A community-rooted organisation dedicated to sustainable development and self-reliance in Sugarr Village, Madang."
        label="Our Story"
      />

      {/* Mission Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
            <div>
              <p className="section-label mb-4">Our Mission</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mb-6 leading-tight">
                Panagu Community Development Association
              </h2>
              <div className="prose-pcda">
                <p>
                  The Panagu Community Development Association (PCDA) is a community-led
                  organisation rooted in Sugarr Village, Sumgilbar LLG, Madang Province,
                  Papua New Guinea.
                </p>
                <p>
                  Founded on the belief that lasting change comes from within, PCDA works
                  to empower local families and communities through sustainable development
                  initiatives — from agriculture and infrastructure to education and
                  community wellbeing.
                </p>
                <p>
                  Our work is guided by a deep respect for the land, the people, and the
                  cultural heritage of the Panagu community. We believe that every village
                  has the capacity to thrive when given the right tools, resources, and
                  support.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Motto */}
              <div className="bg-forest-800 p-8 lg:p-10">
                <p className="section-label text-forest-300 mb-4">Our Motto</p>
                <blockquote className="font-display text-2xl lg:text-3xl font-bold text-white leading-tight">
                  &ldquo;{settings.motto}&rdquo;
                </blockquote>
              </div>

              {/* Values */}
              <div className="bg-sand-50 border border-sand-200 p-8">
                <p className="section-label mb-6 text-earth-700">Our Values</p>
                <ul className="space-y-4">
                  {[
                    { title: "Community Ownership", body: "Every project is driven by the community's own needs and vision." },
                    { title: "Self-Reliance", body: "Building skills and systems that sustain themselves long-term." },
                    { title: "Transparency", body: "Open and honest communication with all stakeholders." },
                    { title: "Cultural Respect", body: "Honouring Panagu heritage in everything we do." },
                  ].map((v, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="w-6 h-6 rounded-full bg-forest-700 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <div>
                        <span className="font-body font-semibold text-forest-900 block">
                          {v.title}
                        </span>
                        <span className="font-body text-sm text-stone-600">{v.body}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Context Section */}
      <section className="py-20 lg:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-4">Where We Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mb-6">
              Sugarr Village, Madang Province
            </h2>
            <p className="font-body text-base lg:text-lg text-stone-600 leading-relaxed mb-4">
              Nestled in Madang Province along Papua New Guinea&apos;s northern coast,
              Sugarr Village is home to the Panagu people — a proud community with deep
              roots and a strong desire for a better future.
            </p>
            <p className="font-body text-base text-stone-600 leading-relaxed">
              The village is located in the Sumgilbar Local Level Government area. The
              community has a school, a church, and a growing network of families committed
              to collective progress. PCDA exists to amplify what is already strong in
              this community.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14">
            {[
              { label: "Province", value: "Madang" },
              { label: "District", value: "Sumgilbar LLG" },
              { label: "Village", value: "Sugarr Village" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white border border-stone-200 p-6 text-center"
              >
                <p className="section-label mb-2 text-earth-600">{item.label}</p>
                <p className="font-display text-2xl font-bold text-forest-800">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaders */}
      <LeadersSection leaders={settings.leaders} />

      {/* CTA */}
      <CTASection
        heading="Work With Us"
        subheading="Interested in supporting PCDA's work? We'd love to hear from you."
        ctaLabel="Contact Us"
        ctaHref="/contact"
        variant="forest"
      />

      <Footer settings={settings} />
    </>
  );
}
