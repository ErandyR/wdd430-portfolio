
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProjectById } from "@/lib/projects-db";
import { updateProject } from "@/app/projects/actions";

interface EditProjectPageProps {
    params: Promise<{ id: string }>;
}

async function EditProjectForm({
    params,
}: EditProjectPageProps) {
    const { id } = await params;
    const projectId = Number(id);

    if (!Number.isSafeInteger(projectId) || projectId < 1) {
        notFound();
    }

    const project = await getProjectById(projectId);

    if (!project) {
        notFound();
    }

    const updateProjectWithId = updateProject.bind(null, id);

    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
            <header>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Edit Project
                </h1>

                <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Update the information for {project.title}.
                </p>
            </header>

            <form
                action={updateProjectWithId}
                className="flex flex-col gap-6"
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="title" className="font-medium">
                        Project Title
                    </label>
                    <input
                        id="title"
                        name="title"
                        type="text"
                        required
                        minLength={2}
                        defaultValue={project.title}
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="description" className="font-medium">
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        required
                        minLength={10}
                        rows={5}
                        defaultValue={project.description}
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="type" className="font-medium">
                        Project Type
                    </label>
                    <select
                        id="type"
                        name="type"
                        required
                        defaultValue={project.type}
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    >
                        <option value="school">School Project</option>
                        <option value="opensource">Open Source</option>
                    </select>
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="technologies" className="font-medium">
                        Technologies
                    </label>
                    <input
                        id="technologies"
                        name="technologies"
                        type="text"
                        required
                        defaultValue={project.technologies.join(", ")}
                        placeholder="React, Next.js, TypeScript"
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                    <p className="text-sm text-gray-500">
                        Separate each technology with a comma.
                    </p>
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="yearCompleted" className="font-medium">
                        Year Completed
                    </label>
                    <input
                        id="yearCompleted"
                        name="yearCompleted"
                        type="number"
                        required
                        min={2000}
                        max={new Date().getFullYear()}
                        defaultValue={project.year_completed?.toString() || ""}
                        placeholder="e.g. 2026"
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="link" className="font-medium">
                        GitHub / Project URL (optional)
                    </label>
                    <input
                        id="link"
                        name="link"
                        type="url"
                        defaultValue={project.link ?? ""}
                        placeholder="https://github.com/..."
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="demo_link" className="font-medium">
                        Live Demo URL (optional)
                    </label>
                    <input
                        id="demo_link"
                        name="demo_link"
                        type="url"
                        defaultValue={project.demo_link ?? ""}
                        placeholder="https://..."
                        className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-700 dark:text-white"
                    />
                </div>

                <div className="flex flex-wrap gap-4">
                    <button
                        type="submit"
                        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
                    >
                        Save Changes
                    </button>

                    <Link
                        href="/dashboard/projects"
                        className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                    >
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default function EditProjectPage({
    params,
}: EditProjectPageProps) {
    return (
        <Suspense fallback={<p>Loading project...</p>}>
            <EditProjectForm params={params} />
        </Suspense>
    );
}
