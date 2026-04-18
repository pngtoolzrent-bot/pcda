// ─── Project ────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  featuredImage: string;
  images: string[];
  videoUrl?: string;
  impact: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Page Section ────────────────────────────────────────────────────────────

export type SectionType =
  | "hero"
  | "text"
  | "leaders"
  | "cta"
  | "projects_preview"
  | "about_preview";

export interface PageSection {
  id: string;
  type: SectionType;
  heading?: string;
  subheading?: string;
  content?: string;
  imageUrl?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  sections: PageSection[];
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

// ─── Site Settings ───────────────────────────────────────────────────────────

export interface Leader {
  name: string;
  title: string;
  imageUrl?: string;
  bio?: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  aboutPreviewText: string;
  motto: string;
  leaders: Leader[];
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  facebookUrl?: string;
  seoTitle: string;
  seoDescription: string;
}

// ─── Admin ───────────────────────────────────────────────────────────────────

export interface AdminUser {
  uid: string;
  email: string;
  role: "admin" | "client";
}
