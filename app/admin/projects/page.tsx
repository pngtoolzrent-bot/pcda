"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllProjectsAdmin, deleteProject, updateProject } from "@/lib/firestore";
import type { Project } from "@/lib/types";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    getAllProjectsAdmin()
      .then(setProjects)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    await deleteProject(id);
    load();
  };

  const handleTogglePublish = async (project: Project) => {
    await updateProject(project.id, { published: !project.published });
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-forest-900">Projects</h1>
          <p className="font-body text-stone-500 mt-1">Manage all projects</p>
        </div>
        <Link href="/admin/projects/new" className="btn-primary text-xs py-2.5">
          + New Project
        </Link>
      </div>

      <div className="bg-white border border-stone-200">
        {loading ? (
          <div className="p-12 text-center text-stone-400 font-body text-sm">Loading projects…</div>
        ) : projects.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-body text-stone-500 mb-4">No projects yet.</p>
            <Link href="/admin/projects/new" className="btn-primary text-xs">
              Create First Project
            </Link>
          </div>
        ) : (
          <>
            <div className="px-6 py-3 border-b border-stone-100 grid grid-cols-12 gap-4">
              <div className="col-span-5 font-body text-xs font-semibold text-stone-400 uppercase tracking-wider">Title</div>
              <div className="col-span-3 font-body text-xs font-semibold text-stone-400 uppercase tracking-wider">Slug</div>
              <div className="col-span-2 font-body text-xs font-semibold text-stone-400 uppercase tracking-wider">Status</div>
              <div className="col-span-2 font-body text-xs font-semibold text-stone-400 uppercase tracking-wider text-right">Actions</div>
            </div>
            <div className="divide-y divide-stone-100">
              {projects.map((p) => (
                <div key={p.id} className="px-6 py-4 grid grid-cols-12 gap-4 items-center hover:bg-stone-50">
                  <div className="col-span-5">
                    <p className="font-body text-sm font-medium text-stone-800 truncate">{p.title}</p>
                    {p.tagline && (
                      <p className="font-body text-xs text-stone-400 mt-0.5 truncate">{p.tagline}</p>
                    )}
                  </div>
                  <div className="col-span-3">
                    <p className="font-body text-xs text-stone-500 truncate">{p.slug}</p>
                  </div>
                  <div className="col-span-2">
                    <button
                      onClick={() => handleTogglePublish(p)}
                      className={`px-2 py-1 rounded text-xs font-body font-semibold transition-colors ${
                        p.published
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                      }`}
                    >
                      {p.published ? "Published" : "Draft"}
                    </button>
                  </div>
                  <div className="col-span-2 flex justify-end gap-3">
                    <Link
                      href={`/projects/${p.slug}`}
                      target="_blank"
                      className="font-body text-xs text-stone-400 hover:text-stone-700 transition-colors"
                    >
                      View
                    </Link>
                    <Link
                      href={`/admin/projects/${p.id}`}
                      className="font-body text-xs text-forest-600 hover:text-forest-800 transition-colors font-medium"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(p.id, p.title)}
                      className="font-body text-xs text-red-400 hover:text-red-600 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
