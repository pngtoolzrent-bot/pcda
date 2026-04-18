# PCDA Website — Setup Guide

**Panagu Community Development Association**
Built with Next.js 14 · Firebase · TailwindCSS · Vercel

---

## What's in This Project

```
pcda-website/
├── app/
│   ├── layout.tsx              # Root layout (fonts, metadata, auth)
│   ├── page.tsx                # Home page
│   ├── about/page.tsx          # About page
│   ├── projects/
│   │   ├── page.tsx            # Projects listing
│   │   └── [slug]/page.tsx     # Project detail
│   ├── contact/page.tsx        # Contact page
│   ├── admin/
│   │   ├── layout.tsx          # Admin shell + auth guard
│   │   ├── page.tsx            # Dashboard
│   │   ├── login/page.tsx      # Login
│   │   ├── projects/           # Projects CRUD
│   │   └── settings/page.tsx   # Site settings editor
│   ├── sitemap.ts              # Auto-generated sitemap
│   ├── robots.ts               # robots.txt
│   └── globals.css             # Global styles + design tokens
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── PageHero.tsx
│   ├── ProjectCard.tsx
│   ├── ProjectGallery.tsx      # Lightbox gallery
│   ├── ProjectVideo.tsx        # YouTube + Facebook embed
│   ├── LeadersSection.tsx
│   ├── CTASection.tsx
│   └── admin/ProjectForm.tsx   # Shared new/edit form
├── lib/
│   ├── firebase.ts             # Firebase client init
│   ├── firestore.ts            # All Firestore read/write functions
│   └── types.ts                # TypeScript types
├── hooks/
│   └── useAuth.tsx             # Auth context + hook
├── scripts/
│   └── seed.mjs                # One-time Firestore seed script
├── public/
│   └── llms.txt                # AI context file
├── firestore.rules             # Firestore security rules
├── firestore.indexes.json      # Firestore indexes
├── next.config.js              # Image domains (Cloudinary)
├── tailwind.config.ts          # Design tokens + custom colours
└── .env.local.example          # Environment variable template
```

---

## Step 1 — Firebase Setup

### 1.1 Create a Firebase Project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add project** → name it `pcda-website`
3. Disable Google Analytics (not needed for V1)
4. Click **Create project**

### 1.2 Enable Firestore

1. In the Firebase console, go to **Build → Firestore Database**
2. Click **Create database**
3. Choose **Start in production mode**
4. Select a region — `asia-southeast1` (Singapore) is closest to PNG
5. Click **Enable**

### 1.3 Apply Security Rules

1. In Firestore, click the **Rules** tab
2. Replace the contents with what's in `firestore.rules`
3. Click **Publish**

### 1.4 Apply Indexes

1. In Firestore, click the **Indexes** tab
2. Click **Add index** for each entry in `firestore.indexes.json`, OR:
3. Deploy via CLI (see Step 4)

### 1.5 Enable Firebase Auth

1. Go to **Build → Authentication**
2. Click **Get started**
3. Under **Sign-in method**, enable **Email/Password**
4. Click **Save**

### 1.6 Create Your Admin User

1. In Authentication, click **Add user**
2. Enter your email and a strong password
3. Click **Add user**
4. This is the account you'll use to log in to `/admin`

### 1.7 Get Your Firebase Config

1. In Firebase console, click the ⚙️ gear → **Project settings**
2. Scroll down to **Your apps** → click **</>** (Web)
3. Register the app (any nickname, no Hosting needed)
4. Copy the `firebaseConfig` object — you'll need these values next

---

## Step 2 — Local Setup

### 2.1 Clone / Extract the Project

If you downloaded the zip, extract it to your development folder.

```bash
cd pcda-website
```

### 2.2 Install Dependencies

```bash
npm install
```

### 2.3 Configure Environment Variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in your Firebase values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=pcda-website.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=pcda-website
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=pcda-website.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

NEXT_PUBLIC_SITE_URL=https://pcda.org.pg
```

### 2.4 Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Step 3 — Seed Initial Data

This populates Firestore with your default site settings and a sample project.

### Option A — Firebase CLI (recommended)

```bash
npm install -g firebase-tools
firebase login
firebase use pcda-website
firebase deploy --only firestore:rules,firestore:indexes
```

### Option B — Seed Script

1. In Firebase console → Project settings → **Service accounts**
2. Click **Generate new private key** → download `serviceAccountKey.json`
3. Place it in the `scripts/` folder
4. Run:

```bash
node scripts/seed.mjs
```

5. **Delete `serviceAccountKey.json` immediately after** — never commit it.

---

## Step 4 — Cloudinary Setup (Image Hosting)

PCDA stores images as URLs. Cloudinary is the recommended free host.

### 4.1 Create a Cloudinary Account

1. Go to [cloudinary.com](https://cloudinary.com) → Sign up free
2. Your **Cloud name** will be shown on the dashboard (e.g. `dxyz123abc`)

### 4.2 Upload Images

1. In Cloudinary, go to **Media Library**
2. Click **Upload** → drag in your images
3. After upload, click the image → copy the **URL**
4. Paste that URL into the CMS (admin settings or project form)

### 4.3 The URL Format

Cloudinary URLs look like:
```
https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1234567/filename.jpg
```

You can also add transformations for optimised images:
```
https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/w_1200,q_auto,f_auto/filename.jpg
```

> The `next.config.js` already has `res.cloudinary.com` whitelisted.

---

## Step 5 — GitHub Repository

### 5.1 Create a New GitHub Repo

1. Go to [github.com/new](https://github.com/new)
2. Name it `pcda-website`
3. Set to **Private**
4. Do NOT initialise with README (you already have one)
5. Click **Create repository**

### 5.2 Push the Project

```bash
git init
git add .
git commit -m "Initial commit — PCDA website V1"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/pcda-website.git
git push -u origin main
```

---

## Step 6 — Vercel Deployment

### 6.1 Connect to Vercel

1. Go to [vercel.com](https://vercel.com) → Log in with GitHub
2. Click **Add New Project**
3. Import your `pcda-website` repository
4. Framework preset: **Next.js** (auto-detected)

### 6.2 Add Environment Variables

In Vercel's project settings → **Environment Variables**, add all values from `.env.local`:

| Key | Value |
|-----|-------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | your value |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | your value |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | your value |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | your value |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | your value |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | your value |
| `NEXT_PUBLIC_SITE_URL` | `https://pcda.org.pg` |

### 6.3 Deploy

Click **Deploy**. Vercel will build and deploy. Your site will be live at:
`https://pcda-website.vercel.app`

### 6.4 Connect a Custom Domain (Optional)

1. In Vercel project → **Settings → Domains**
2. Add `pcda.org.pg` and/or `www.pcda.org.pg`
3. Follow the DNS instructions to point your domain to Vercel

---

## Step 7 — First Login & Content Setup

1. Open `https://your-domain.vercel.app/admin`
2. Log in with the email/password you created in Firebase Auth
3. Go to **Site Settings** and fill in:
   - Logo URL (upload to Cloudinary first)
   - Hero image URL
   - Hero title and subtitle
   - Contact details
   - Leader photos and bios
4. Go to **Projects → New Project** to add your first real project
5. Your homepage will update within 60 seconds (SSG revalidation)

---

## Admin Panel Overview

| Page | What You Can Do |
|------|----------------|
| `/admin` | Dashboard — overview of all projects |
| `/admin/projects` | List, publish/unpublish, delete projects |
| `/admin/projects/new` | Create a new project |
| `/admin/projects/[id]` | Edit an existing project |
| `/admin/settings` | Edit hero, contact info, leaders, SEO |

### Adding a Project (Step by Step)

1. Upload your images to Cloudinary → copy URLs
2. Go to `/admin/projects/new`
3. Fill in Title, Tagline, Description
4. Paste the featured image URL
5. Paste gallery image URLs (one per line)
6. Add impact bullet points (one per line)
7. Optionally add a YouTube or Facebook video URL
8. Toggle **Published** ON when ready
9. Click **Create Project**

---

## Firestore Data Structure

```
/siteSettings/main          ← single document
  siteName, tagline, logoUrl, heroTitle, heroSubtitle,
  heroImage, motto, leaders[], contactEmail, contactPhone,
  contactAddress, facebookUrl, seoTitle, seoDescription

/projects/{id}
  title, slug, tagline, description,
  featuredImage, images[], videoUrl, impact[],
  published, createdAt, updatedAt
```

---

## Deployment Checklist

- [ ] Firebase project created
- [ ] Firestore enabled (production mode)
- [ ] Security rules deployed
- [ ] Indexes created
- [ ] Auth enabled with admin user created
- [ ] `.env.local` filled in
- [ ] `npm run dev` works locally
- [ ] Firestore seeded with initial data
- [ ] Cloudinary account created
- [ ] GitHub repo created and pushed
- [ ] Vercel connected to GitHub repo
- [ ] Environment variables added to Vercel
- [ ] Site deployed and accessible
- [ ] Admin login works on live site
- [ ] Site settings filled in via admin panel
- [ ] First project created

---

## Going Live Checklist

- [ ] Hero image uploaded and set
- [ ] Logo uploaded and set
- [ ] Leader photos uploaded and set
- [ ] Contact email and phone filled in
- [ ] Facebook URL added (if applicable)
- [ ] SEO title and description reviewed
- [ ] At least one published project
- [ ] Custom domain connected (if applicable)
- [ ] Test on mobile device

---

## Troubleshooting

**"Firebase: No Firebase App" error**
→ Check that all `NEXT_PUBLIC_FIREBASE_*` env vars are set correctly in `.env.local`

**Images not loading**
→ Make sure the image domain is listed in `next.config.js` under `remotePatterns`

**Admin redirects to login on every visit**
→ Firebase Auth persists session in the browser. If it keeps redirecting, check your Firebase Auth is enabled and the user exists.

**Firestore permission denied**
→ Check your `firestore.rules` are deployed. In development, you can temporarily set rules to `allow read, write: if true;` to test, then revert.

**Site not updating after CMS change**
→ Wait 60 seconds (SSG revalidate interval). If still not updating, trigger a Vercel redeploy.

---

## V2 Roadmap (Future)

- Blog system
- Cloudinary upload widget (direct upload from admin)
- Role-based access (admin vs editor)
- Image alt text fields
- Draft preview links

---

*Built for PCDA — Panagu Community Development Association*
*Sugarr Village, Sumgilbar LLG, Madang Province, Papua New Guinea*
