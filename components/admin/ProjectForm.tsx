"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createProject, updateProject } from "@/lib/firestore";
import type { Project } from "@/lib/types";

interface ProjectFormProps {
  initialData?: Project;
  mode: "new" | "edit";
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function ProjectForm({ initialData, mode }: ProjectFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    tagline: initialData?.tagline || "",
    description: initialData?.description || "",
    featuredImage: initialData?.featuredImage || "",
    images: (initialData?.images || []).join("\n"),
    videoUrl: initialData?.videoUrl || "",
    impact: (initialData?.impact || []).join("\n"),
    published: initialData?.published ?? false,
  });

  const set = (field: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    set("title", title);
    if (mode === "new") set("slug", slugify(title));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        tagline: form.tagline.trim(),
        description: form.description.trim(),
        featuredImage: form.featuredImage.trim(),
        images: form.images.split("\n").map((s) => s.trim()).filter(Boolean),
        videoUrl: form.videoUrl.trim(),
        impact: form.impact.split("\n").map((s) => s.trim()).filter(Boolean),
        published: form.published,
      };

      if (mode === "new") {
        await createProject(data);
      } else if (initialData?.id) {
        await updateProject(initialData.id, data);
      }

      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      if (mode === "new") router.push("/admin/projects");
    } catch (err) {
      console.error(err);
      alert("Error saving project. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full border border-stone-300 px-4 py-2.5 font-body text-sm focus:outline-none focus:border-forest-600 focus:ring-1 focus:ring-forest-600";
  const labelClass =
    "block font-body text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2";
  const hintClass = "font-body text-xs text-stone-400 mt-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Info */}
      <div className="bg-white border border-stone-200 p-6">
        <h2 className="font-body font-semibold text-forest-900 mb-6 pb-4 border-b border-stone-100">
          Basic Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={handleTitleChange}
              required
              className={inputClass}
              placeholder="Clean Water Initiative"
            />
          </div>
          <div>
            <label className={labelClass}>Slug *</label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => set("slug", slugify(e.target.value))}
              required
              className={inputClass}
              placeholder="clean-water-initiative"
            />
            <p className={hintClass}>URL: /projects/{form.slug || "your-slug"}</p>
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Tagline</label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => set("tagline", e.target.value)}
              className={inputClass}
              placeholder="Bringing clean water to every household in Sugarr Village"
            />
            <p className={hintClass}>Short one-liner shown on the projects grid.</p>
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Description *</label>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              required
              rows={6}
              className={inputClass}
              placeholder="Describe the project in detail. Use new lines to separate paragraphs."
            />
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white border border-stone-200 p-6">
        <h2 className="font-body font-semibold text-forest-900 mb-6 pb-4 border-b border-stone-100">
          Images
        </h2>
        <div className="space-y-6">
          <div>
            <label className={labelClass}>Featured Image URL</label>
            <input
              type="url"
              value={form.featuredImage}
              onChange={(e) => set("featuredImage", e.target.value)}
              className={inputClass}
              placeholder="https://res.cloudinary.com/your-cloud/image/upload/..."
            />
            {form.featuredImage && (
              <div className="mt-3 relative w-40 h-28 rounded overflow-hidden border border-stone-200">
                <Image
                  src={form.featuredImage}
                  alt="Featured preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <p className={hintClass}>
              Upload to Cloudinary first, then paste the URL here.
            </p>
          </div>
          <div>
            <label className={labelClass}>Gallery Image URLs</label>
            <textarea
              value={form.images}
              onChange={(e) => set("images", e.target.value)}
              rows={5}
              className={inputClass}
              placeholder={`https://res.cloudinary.com/.../image1.jpg\nhttps://res.cloudinary.com/.../image2.jpg`}
            />
            <p className={hintClass}>
              One URL per line. These appear in the project&apos;s image gallery.
            </p>
          </div>
        </div>
      </div>

      {/* Video */}
      <div className="bg-white border border-stone-200 p-6">
        <h2 className="font-body font-semibold text-forest-900 mb-6 pb-4 border-b border-stone-100">
          Video (Optional)
        </h2>
        <div>
          <label className={labelClass}>Video URL</label>
          <input
            type="url"
            value={form.videoUrl}
            onChange={(e) => set("videoUrl", e.target.value)}
            className={inputClass}
            placeholder="https://www.youtube.com/watch?v=... or Facebook video URL"
          />
          <p className={hintClass}>Supports YouTube and Facebook video URLs.</p>
        </div>
      </div>

      {/* Impact */}
      <div className="bg-white border border-stone-200 p-6">
        <h2 className="font-body font-semibold text-forest-900 mb-6 pb-4 border-b border-stone-100">
          Impact
        </h2>
        <div>
          <label className={labelClass}>Impact Points</label>
          <textarea
            value={form.impact}
            onChange={(e) => set("impact", e.target.value)}
            rows={5}
            className={inputClass}
            placeholder={`Provided clean water to 150+ families\nReduced waterborne illness by 60%\nBuilt 3 community water stations`}
          />
          <p className={hintClass}>
            One impact point per line. Shown as a bullet list on the project page.
          </p>
        </div>
      </div>

      {/* Publish */}
      <div className="bg-white border border-stone-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-body font-semibold text-forest-900">Publish Status</h2>
            <p className="font-body text-sm text-stone-500 mt-0.5">
              {form.published
                ? "This project is visible on the website."
                : "This project is saved as a draft."}
            </p>
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <span className="font-body text-sm text-stone-600">
              {form.published ? "Published" : "Draft"}
            </span>
            <div
              onClick={() => set("published", !form.published)}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                form.published ? "bg-forest-600" : "bg-stone-300"
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                  form.published ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </div>
          </label>
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {saving ? "Saving…" : mode === "new" ? "Create Project" : "Save Changes"}
        </button>
        {saved && (
          <span className="font-body text-sm text-green-600 font-medium">
            ✓ Saved successfully
          </span>
        )}
        <button
          type="button"
          onClick={() => router.push("/admin/projects")}
          className="font-body text-sm text-stone-500 hover:text-stone-700 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
