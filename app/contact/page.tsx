import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteSettings } from "@/lib/firestore";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Panagu Community Development Association — located in Sugarr Village, Madang, Papua New Guinea.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <Navbar logoUrl={settings.logoUrl} siteName={settings.siteName} />

      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you — whether you want to support our work, partner with us, or simply learn more."
        label="Get in Touch"
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

            {/* Contact Info */}
            <div>
              <p className="section-label mb-4">Contact Information</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mb-8 leading-tight">
                Reach the PCDA Team
              </h2>

              <div className="space-y-6">
                {settings.contactEmail && (
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-forest-100 rounded-full flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-body text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Email</p>
                      <a
                        href={`mailto:${settings.contactEmail}`}
                        className="font-body text-forest-700 hover:text-forest-900 font-medium transition-colors"
                      >
                        {settings.contactEmail}
                      </a>
                    </div>
                  </div>
                )}

                {settings.contactPhone && (
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-forest-100 rounded-full flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-body text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Phone</p>
                      <a
                        href={`tel:${settings.contactPhone}`}
                        className="font-body text-forest-700 hover:text-forest-900 font-medium transition-colors"
                      >
                        {settings.contactPhone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-forest-100 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-body text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Location</p>
                    <p className="font-body text-stone-700 leading-relaxed">
                      {settings.contactAddress}
                    </p>
                  </div>
                </div>

                {settings.facebookUrl && (
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-forest-100 rounded-full flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-forest-700" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-body text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Facebook</p>
                      <a
                        href={settings.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-forest-700 hover:text-forest-900 font-medium transition-colors"
                      >
                        Follow us on Facebook
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Card */}
            <div>
              <div className="bg-sand-50 border border-sand-200 p-8 lg:p-10">
                <p className="section-label mb-4 text-earth-700">Get Involved</p>
                <h3 className="font-display text-2xl font-bold text-forest-900 mb-4">
                  How Can We Work Together?
                </h3>
                <p className="font-body text-stone-600 leading-relaxed mb-8">
                  Whether you&apos;re a donor, partner organisation, volunteer, or simply
                  someone who believes in what PCDA is doing — we want to connect with you.
                  Send us an email and we&apos;ll respond as soon as we can.
                </p>

                <div className="space-y-4">
                  {[
                    "Support a specific project",
                    "Partner with PCDA",
                    "Volunteer in the community",
                    "Media & press enquiries",
                    "General questions",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-earth-500" />
                      <span className="font-body text-sm text-stone-700">{item}</span>
                    </div>
                  ))}
                </div>

                {settings.contactEmail && (
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="btn-primary mt-8 w-full justify-center"
                  >
                    Send an Email
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </>
  );
}
