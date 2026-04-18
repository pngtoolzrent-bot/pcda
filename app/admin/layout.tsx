"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (!loading && !user && !isLoginPage) {
      router.replace("/admin/login");
    }
  }, [user, loading, isLoginPage, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-100 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-forest-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user && !isLoginPage) return null;

  if (isLoginPage) return <>{children}</>;

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: "⊞" },
    { href: "/admin/projects", label: "Projects", icon: "📋" },
    { href: "/admin/settings", label: "Site Settings", icon: "⚙️" },
  ];

  return (
    <div className="min-h-screen bg-stone-100 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-forest-950 text-white flex flex-col shrink-0">
        <div className="p-5 border-b border-forest-800">
          <div className="font-display text-lg font-bold text-white">PCDA Admin</div>
          <div className="font-body text-xs text-forest-400 mt-0.5 truncate">
            {user?.email}
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-body text-sm transition-colors ${
                  active
                    ? "bg-forest-700 text-white"
                    : "text-forest-300 hover:bg-forest-900 hover:text-white"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-forest-800">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-body text-sm text-forest-400 hover:text-white transition-colors"
            target="_blank"
          >
            <span>↗</span> View Site
          </Link>
          <button
            onClick={() => signOut().then(() => router.replace("/admin/login"))}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-body text-sm text-forest-400 hover:text-red-400 transition-colors"
          >
            <span>→</span> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
