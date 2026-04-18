import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-forest-700 flex items-center justify-center mx-auto mb-8">
          <span className="font-display text-white text-2xl font-bold">PC</span>
        </div>
        <p className="section-label mb-4 text-earth-600">404 — Page Not Found</p>
        <h1 className="font-display text-4xl font-bold text-forest-900 mb-4">
          This page doesn&apos;t exist
        </h1>
        <p className="font-body text-stone-500 leading-relaxed mb-8">
          The page you&apos;re looking for may have been moved or removed. Let&apos;s
          get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/projects" className="btn-outline">
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
