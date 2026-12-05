
import Link from "next/link";
import { Suspense } from "react";

import { deleteProject } from "@/app/projects/actions";
import ProjectSearch from "@/components/ProjectSearch";
import Pagination from "@/components/Pagination";

import {
    fetchFilteredProjects,
    fetchProjectsPages,
} from "@/lib/projects-db";

interface DashboardProjectsPageProps {
    searchParams: Promise<{
        query?: string;
        page?: string;
    }>;
}

async function DashboardProjectsResults({
    searchParams,
}: DashboardProjectsPageProps) {
    const params = await searchParams;

    const query = params.query?.trim().slice(0, 100) || "";
    const requestedPage = Number(params.page) || 1;

    const validPage =
        Number.isInteger(requestedPage) && requestedPage > 0
            ? requestedPage
            : 1;

    const totalPages = await fetchProjectsPages(query);

    const currentPage =
        totalPages > 0
            ? Math.min(validPage, totalPages)
            : 1;

    const projects = await fetchFilteredProjects(query, currentPage);

    return (
        <>
            <div className="grid grid-cols-1 gap-6">
                {projects.length > 0 ? (
                    projects.map((project) => (
                        <article
                            key={project.id}
                            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                        >
                            <h3 className="text-xl font-bold">
                                {project.title}
                            </h3>

                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                {project.description}
                            </p>

                            <p className="mt-3 text-sm text-gray-500">
                                <strong>Technologies:</strong>{" "}
                                {project.technologies.join(", ")}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-3">
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline"
                                    >
                                        GitHub
                                    </a>
                                )}

                                {project.demo_link && (
                                    <a
                                        href={project.demo_link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline"
                                    >
                                        Live Demo
                                    </a>
                                )}
                            </div>

                            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
                                <Link
                                    href={`/dashboard/projects/${project.id}/edit`}
                                    className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                                >
                                    Edit Project
                                </Link>

                                <form
                                    action={deleteProject.bind(
                                        null,
                                        project.id.toString()
                                    )}
                                >
                                    <button
                                        type="submit"
                                        className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                                    >
                                        Delete Project
                                    </button>
                                </form>
                            </div>
                        </article>
                    ))
                ) : (
                    <p className="text-gray-600 dark:text-gray-400">
                        No projects found. Try adjusting your search.
                    </p>
                )}
            </div>

            <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
            />
        </>
    );
}

export default function DashboardProjectsPage({
    searchParams,
}: DashboardProjectsPageProps) {
    return (
        <div className="flex flex-col gap-8">
            <header className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">
                        Manage Projects
                    </h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Create, edit, and manage your portfolio projects.
                    </p>
                </div>

                <Link
                    href="/dashboard/projects/new"
                    className="rounded-md bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
                >
                    + Add Project
                </Link>
            </header>

            <section className="flex flex-col gap-6">
                <Suspense
                    fallback={<p>Loading search...</p>}
                >
                    <ProjectSearch />
                </Suspense>

                <Suspense
                    fallback={<p>Loading projects...</p>}
                >
                    <DashboardProjectsResults
                        searchParams={searchParams}
                    />
                </Suspense>
            </section>
        </div>
    );
}
