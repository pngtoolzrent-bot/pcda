"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllProjectsAdmin } from "@/lib/firestore";
import type { Project } from "@/lib/types";

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllProjectsAdmin()
      .then(setProjects)
      .finally(() => setLoading(false));
  }, []);

  const published = projects.filter((p) => p.published).length;
  const drafts = projects.filter((p) => !p.published).length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-forest-900">Dashboard</h1>
        <p className="font-body text-stone-500 mt-1">Welcome back to PCDA CMS</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {[
          { label: "Total Projects", value: projects.length, color: "bg-forest-700" },
          { label: "Published", value: published, color: "bg-green-600" },
          { label: "Drafts", value: drafts, color: "bg-amber-500" },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-stone-200 p-6 flex items-center gap-4">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
              <span className="font-display text-xl font-bold text-white">
                {loading ? "—" : stat.value}
              </span>
            </div>
            <span className="font-body text-sm font-semibold text-stone-600">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {[
          {
            href: "/admin/projects/new",
            icon: "➕",
            title: "New Project",
            desc: "Add a new project to the website",
          },
          {
            href: "/admin/projects",
            icon: "📋",
            title: "Manage Projects",
            desc: "Edit, publish, or delete projects",
          },
          {
            href: "/admin/settings",
            icon: "⚙️",
            title: "Site Settings",
            desc: "Update hero, contact info, leaders",
          },
        ].map((action, i) => (
          <Link
            key={i}
            href={action.href}
            className="bg-white border border-stone-200 p-6 hover:border-forest-300 hover:shadow-md transition-all group"
          >
            <span className="text-3xl block mb-3">{action.icon}</span>
            <h3 className="font-body font-semibold text-forest-900 mb-1 group-hover:text-forest-700">
              {action.title}
            </h3>
            <p className="font-body text-sm text-stone-500">{action.desc}</p>
          </Link>
        ))}
      </div>

      {/* Recent Projects */}
      <div className="bg-white border border-stone-200">
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
          <h2 className="font-body font-semibold text-forest-900">Recent Projects</h2>
          <Link href="/admin/projects" className="font-body text-xs text-forest-600 hover:text-forest-800">
            View all →
          </Link>
        </div>
        {loading ? (
          <div className="p-8 text-center text-stone-400 font-body text-sm">Loading…</div>
        ) : projects.length === 0 ? (
          <div className="p-8 text-center text-stone-400 font-body text-sm">
            No projects yet.{" "}
            <Link href="/admin/projects/new" className="text-forest-600 hover:underline">
              Create your first project.
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-stone-100">
            {projects.slice(0, 5).map((p) => (
              <div key={p.id} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="font-body text-sm font-medium text-stone-800">{p.title}</p>
                  <p className="font-body text-xs text-stone-400 mt-0.5">/projects/{p.slug}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-body font-semibold ${
                      p.published
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {p.published ? "Published" : "Draft"}
                  </span>
                  <Link
                    href={`/admin/projects/${p.id}`}
                    className="font-body text-xs text-forest-600 hover:text-forest-800"
                  >
                    Edit →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
