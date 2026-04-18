import ProjectForm from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-forest-900">New Project</h1>
        <p className="font-body text-stone-500 mt-1">Create a new project for the website</p>
      </div>
      <ProjectForm mode="new" />
    </div>
  );
}
