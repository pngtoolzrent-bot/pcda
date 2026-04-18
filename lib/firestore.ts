import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Project, SiteSettings, Page } from "./types";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function toDateString(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === "string") return val;
  return new Date().toISOString();
}

// ─── Site Settings ───────────────────────────────────────────────────────────

export async function getSiteSettings(): Promise<SiteSettings> {
  const ref = doc(db, "siteSettings", "main");
  const snap = await getDoc(ref);
  if (!snap.exists()) return defaultSiteSettings;
  return { ...defaultSiteSettings, ...snap.data() } as SiteSettings;
}

export async function updateSiteSettings(data: Partial<SiteSettings>): Promise<void> {
  const ref = doc(db, "siteSettings", "main");
  await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
}

// ─── Projects ────────────────────────────────────────────────────────────────

export async function getProjects(): Promise<Project[]> {
  const q = query(
    collection(db, "projects"),
    where("published", "==", true),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: toDateString(d.data().createdAt),
    updatedAt: toDateString(d.data().updatedAt),
  })) as Project[];
}

export async function getAllProjectsAdmin(): Promise<Project[]> {
  const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: toDateString(d.data().createdAt),
    updatedAt: toDateString(d.data().updatedAt),
  })) as Project[];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const q = query(collection(db, "projects"), where("slug", "==", slug));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return {
    id: d.id,
    ...d.data(),
    createdAt: toDateString(d.data().createdAt),
    updatedAt: toDateString(d.data().updatedAt),
  } as Project;
}

export async function createProject(
  data: Omit<Project, "id" | "createdAt" | "updatedAt">
): Promise<string> {
  const ref = await addDoc(collection(db, "projects"), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateProject(
  id: string,
  data: Partial<Project>
): Promise<void> {
  const ref = doc(db, "projects", id);
  await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
}

export async function deleteProject(id: string): Promise<void> {
  await deleteDoc(doc(db, "projects", id));
}

// ─── Pages ───────────────────────────────────────────────────────────────────

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const q = query(collection(db, "pages"), where("slug", "==", slug));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return {
    id: d.id,
    ...d.data(),
    updatedAt: toDateString(d.data().updatedAt),
  } as Page;
}

export async function updatePage(id: string, data: Partial<Page>): Promise<void> {
  const ref = doc(db, "pages", id);
  await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
}

// ─── Defaults ────────────────────────────────────────────────────────────────

export const defaultSiteSettings: SiteSettings = {
  siteName: "PCDA",
  tagline: "Panagu Community Development Association",
  logoUrl: "",
  heroTitle: "Prosperity through Self Reliance",
  heroSubtitle:
    "Empowering the Panagu community of Sugarr Village, Madang through sustainable development.",
  heroImage: "",
  aboutPreviewText:
    "PCDA is a community-led organization dedicated to sustainable development and self-reliance in Sugarr Village, Madang Province.",
  motto: "Prosperity through Self Reliance",
  leaders: [
    {
      name: "Nathan Karagos",
      title: "President",
      imageUrl: "",
      bio: "",
    },
    {
      name: "John Karagos",
      title: "Vice President",
      imageUrl: "",
      bio: "",
    },
  ],
  contactEmail: "info@pcda.org.pg",
  contactPhone: "",
  contactAddress: "Sugarr Village, Sumgilbar LLG, Madang Province, Papua New Guinea",
  facebookUrl: "",
  seoTitle: "PCDA — Panagu Community Development Association",
  seoDescription:
    "PCDA empowers the Panagu community through sustainable development projects in Sugarr Village, Madang, Papua New Guinea.",
};
