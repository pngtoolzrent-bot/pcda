/**
 * Firestore Seed Script
 * Run once after setting up your Firebase project to populate initial data.
 *
 * Usage:
 *   node scripts/seed.mjs
 *
 * Requirements:
 *   - Node.js 18+
 *   - Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY
 *     as environment variables, OR place a serviceAccountKey.json in this folder.
 */

import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

let credential;
const keyPath = join(__dirname, "serviceAccountKey.json");
if (existsSync(keyPath)) {
  const serviceAccount = JSON.parse(readFileSync(keyPath, "utf8"));
  credential = cert(serviceAccount);
} else {
  credential = cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  });
}

initializeApp({ credential });
const db = getFirestore();

async function seed() {
  console.log("🌱 Seeding Firestore...\n");

  // ── Site Settings ──────────────────────────────────────────────────────────
  await db.doc("siteSettings/main").set({
    siteName: "PCDA",
    tagline: "Panagu Community Development Association",
    logoUrl: "",
    heroTitle: "Prosperity through Self Reliance",
    heroSubtitle:
      "Empowering the Panagu community of Sugarr Village, Madang through sustainable development.",
    heroImage: "",
    aboutPreviewText:
      "PCDA is a community-led organisation dedicated to sustainable development and self-reliance in Sugarr Village, Madang Province, Papua New Guinea.",
    motto: "Prosperity through Self Reliance",
    leaders: [
      {
        name: "Nathan Karagos",
        title: "President",
        imageUrl: "",
        bio: "Nathan leads PCDA with a vision for long-term community prosperity and self-sufficiency.",
      },
      {
        name: "John Karagos",
        title: "Vice President",
        imageUrl: "",
        bio: "John drives PCDA's project operations and community engagement across Sugarr Village.",
      },
    ],
    contactEmail: "info@pcda.org.pg",
    contactPhone: "",
    contactAddress:
      "Sugarr Village, Sumgilbar LLG, Madang Province, Papua New Guinea",
    facebookUrl: "",
    seoTitle: "PCDA — Panagu Community Development Association",
    seoDescription:
      "PCDA empowers the Panagu community through sustainable development projects in Sugarr Village, Madang, Papua New Guinea.",
    updatedAt: new Date(),
  });
  console.log("✅ siteSettings/main created");

  // ── Sample Project ─────────────────────────────────────────────────────────
  await db.collection("projects").add({
    title: "Sugarr Village Water Project",
    slug: "sugarr-village-water-project",
    tagline: "Bringing clean water to every household in Sugarr Village",
    description:
      "The Sugarr Village Water Project is one of PCDA's flagship initiatives. Recognising that access to clean water is foundational to health, education, and economic opportunity, this project focuses on building sustainable water infrastructure for the community.\n\nWorking closely with villagers, local engineers, and partner organisations, PCDA has designed a gravity-fed water system that draws from a clean mountain source and delivers water directly to households and the village school.\n\nThe project also includes community training on maintenance and water hygiene, ensuring the system remains operational for generations to come.",
    featuredImage: "",
    images: [],
    videoUrl: "",
    impact: [
      "Clean water access for 150+ households",
      "Reduced waterborne illness in the community",
      "Village school now has reliable water supply",
      "Community trained in system maintenance",
      "Foundation laid for future sanitation projects",
    ],
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  console.log("✅ Sample project created");

  console.log("\n🎉 Seed complete! Your Firestore is ready.\n");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
