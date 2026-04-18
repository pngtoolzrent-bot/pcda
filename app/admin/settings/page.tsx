"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getSiteSettings, updateSiteSettings } from "@/lib/firestore";
import type { SiteSettings, Leader } from "@/lib/types";
import { defaultSiteSettings } from "@/lib/firestore";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(defaultSiteSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSiteSettings()
      .then(setSettings)
      .finally(() => setLoading(false));
  }, []);

  const set = (field: keyof SiteSettings, value: unknown) =>
    setSettings((prev) => ({ ...prev, [field]: value }));

  const setLeader = (index: number, field: keyof Leader, value: string) => {
    const updated = settings.leaders.map((l, i) =>
      i === index ? { ...l, [field]: value } : l
    );
    set("leaders", updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSiteSettings(settings);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      alert("Error saving settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full border border-stone-300 px-4 py-2.5 font-body text-sm focus:outline-none focus:border-forest-600 focus:ring-1 focus:ring-forest-600";
  const labelClass =
    "block font-body text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2";
  const hintClass = "font-body text-xs text-stone-400 mt-1.5";

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-8 h-8 border-2 border-forest-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-forest-900">Site Settings</h1>
        <p className="font-body text-stone-500 mt-1">
          Control your homepage, contact info, and leaders
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* Branding */}
        <div className="bg-white border border-stone-200 p-6">
          <h2 className="font-body font-semibold text-forest-900 mb-6 pb-4 border-b border-stone-100">
            Branding
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Site Name</label>
              <input type="text" value={settings.siteName} onChange={(e) => set("siteName", e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Tagline</label>
              <input type="text" value={settings.tagline} onChange={(e) => set("tagline", e.target.value)} className={inputClass} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Logo URL</label>
              <input type="url" value={settings.logoUrl} onChange={(e) => set("logoUrl", e.target.value)} className={inputClass} placeholder="https://res.cloudinary.com/..." />
              {settings.logoUrl && (
                <div className="mt-3 relative w-16 h-16 rounded-full overflow-hidden border border-stone-200">
                  <Image src={settings.logoUrl} alt="Logo preview" fill className="object-cover" />
                </div>
              )}
              <p className={hintClass}>Upload to Cloudinary, paste URL here. Displays as a circle in the navbar.</p>
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Motto</label>
              <input type="text" value={settings.motto} onChange={(e) => set("motto", e.target.value)} className={inputClass} />
            </div>
          </div>
        </div>

        {/* Hero */}
        <div className="bg-white border border-stone-200 p-6">
          <h2 className="font-body font-semibold text-forest-900 mb-6 pb-4 border-b border-stone-100">
            Homepage Hero
          </h2>
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className={labelClass}>Hero Title</label>
              <input type="text" value={settings.heroTitle} onChange={(e) => set("heroTitle", e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Hero Subtitle</label>
              <textarea value={settings.heroSubtitle} onChange={(e) => set("heroSubtitle", e.target.value)} rows={3} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Hero Image URL</label>
              <input type="url" value={settings.heroImage} onChange={(e) => set("heroImage", e.target.value)} className={inputClass} placeholder="https://res.cloudinary.com/..." />
              {settings.heroImage && (
                <div className="mt-3 relative w-48 h-28 overflow-hidden border border-stone-200">
                  <Image src={settings.heroImage} alt="Hero preview" fill className="object-cover" />
                </div>
              )}
            </div>
            <div>
              <label className={labelClass}>About Preview Text</label>
              <textarea value={settings.aboutPreviewText} onChange={(e) => set("aboutPreviewText", e.target.value)} rows={3} className={inputClass} />
              <p className={hintClass}>Shown in the &quot;Who We Are&quot; section on the homepage.</p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white border border-stone-200 p-6">
          <h2 className="font-body font-semibold text-forest-900 mb-6 pb-4 border-b border-stone-100">
            Contact Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Email</label>
              <input type="email" value={settings.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input type="text" value={settings.contactPhone} onChange={(e) => set("contactPhone", e.target.value)} className={inputClass} placeholder="+675 XXXX XXXX" />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Address</label>
              <input type="text" value={settings.contactAddress} onChange={(e) => set("contactAddress", e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Facebook URL</label>
              <input type="url" value={settings.facebookUrl || ""} onChange={(e) => set("facebookUrl", e.target.value)} className={inputClass} placeholder="https://facebook.com/pcda" />
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="bg-white border border-stone-200 p-6">
          <h2 className="font-body font-semibold text-forest-900 mb-6 pb-4 border-b border-stone-100">
            SEO
          </h2>
          <div className="space-y-6">
            <div>
              <label className={labelClass}>SEO Title</label>
              <input type="text" value={settings.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} className={inputClass} />
              <p className={hintClass}>Shown in browser tab and Google results. Keep under 60 characters.</p>
            </div>
            <div>
              <label className={labelClass}>SEO Description</label>
              <textarea value={settings.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} rows={3} className={inputClass} />
              <p className={hintClass}>Shown in Google search results. Keep under 160 characters.</p>
            </div>
          </div>
        </div>

        {/* Leaders */}
        <div className="bg-white border border-stone-200 p-6">
          <h2 className="font-body font-semibold text-forest-900 mb-6 pb-4 border-b border-stone-100">
            Leadership
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {settings.leaders.map((leader, i) => (
              <div key={i} className="border border-stone-200 p-5 space-y-4">
                <p className="font-body text-xs font-semibold text-stone-400 uppercase tracking-wider">
                  Leader {i + 1}
                </p>
                <div>
                  <label className={labelClass}>Name</label>
                  <input type="text" value={leader.name} onChange={(e) => setLeader(i, "name", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Title / Role</label>
                  <input type="text" value={leader.title} onChange={(e) => setLeader(i, "title", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Photo URL</label>
                  <input type="url" value={leader.imageUrl || ""} onChange={(e) => setLeader(i, "imageUrl", e.target.value)} className={inputClass} placeholder="https://res.cloudinary.com/..." />
                </div>
                <div>
                  <label className={labelClass}>Bio (optional)</label>
                  <textarea value={leader.bio || ""} onChange={(e) => setLeader(i, "bio", e.target.value)} rows={3} className={inputClass} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-4">
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed">
            {saving ? "Saving…" : "Save All Settings"}
          </button>
          {saved && (
            <span className="font-body text-sm text-green-600 font-medium">
              ✓ Settings saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
