import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import ProjectSearch from "@/components/ProjectSearch";
import Pagination from "@/components/Pagination";

import {
    fetchFilteredProjects,
    fetchProjectsPages,
} from "@/lib/projects-db";

export const metadata: Metadata = {
    title: "Projects",
    description: "Explore my portfolio of web development projects, including personal applications, open-source contributions, and academic software projects.",
};

interface ProjectsPageProps {
    searchParams: Promise<{
        query?: string;
        page?: string;
    }>;
}

// This component handles the asynchronous database operations.
async function ProjectsResults({
    searchParams,
}: ProjectsPageProps) {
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

    const projects = await fetchFilteredProjects(
        query,
        currentPage
    );

    return (
        <>
            {/* Project results */}
            <div className="grid grid-cols-1 gap-6">
                {projects.length > 0 ? (
                    projects.map((project) => (
                        <article
                            key={project.id}
                            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                        >
                            <h3 className="text-xl font-bold text-brand">
                                {project.title}
                            </h3>

                            <p className="mt-3 text-gray-600 dark:text-gray-300">
                                {project.description}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.technologies.map(
                                    (technology) => (
                                        <span
                                            key={technology}
                                            className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-800"
                                        >
                                            {technology}
                                        </span>
                                    )
                                )}
                            </div>

                            <div className="mt-5 flex flex-wrap gap-4">
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold text-blue-600 hover:underline"
                                    >
                                        View on GitHub →
                                    </a>
                                )}

                                {project.demo_link && (
                                    <a
                                        href={project.demo_link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold text-blue-600 hover:underline"
                                    >
                                        Live Demo →
                                    </a>
                                )}
                            </div>
                        </article>
                    ))
                ) : (
                    <p className="py-8 text-center text-gray-600 dark:text-gray-300">
                        No projects found. Try a different search term.
                    </p>
                )}
            </div>

            {/* Pagination */}
            <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
            />
        </>
    );
}

export default function ProjectsPage({
    searchParams,
}: ProjectsPageProps) {
    return (
        <div className="flex flex-col gap-8">

            {/* Page introduction */}
            <header>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Projects Overview
                </h2>

                <p className="mt-2 text-gray-600 dark:text-gray-300">
                    Welcome to my projects portfolio! Here you can explore
                    the applications and software projects I have developed
                    through personal learning and academic experiences.
                </p>
            </header>

            {/* Project categories */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                <Link
                    href="/projects/opensource"
                    className="rounded-xl border border-gray-200 bg-blue-50 p-6 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
                >
                    <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400">
                        Open Source Projects
                    </h3>

                    <p className="mt-3 text-gray-700 dark:text-gray-300">
                        Explore my personal projects, experiments, and
                        contributions to open-source development.
                    </p>

                    <span className="mt-4 inline-block font-semibold text-blue-600">
                        Explore projects →
                    </span>
                </Link>

                <Link
                    href="/projects/school"
                    className="rounded-xl border border-gray-200 bg-purple-50 p-6 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
                >
                    <h3 className="text-xl font-bold text-purple-700 dark:text-purple-400">
                        School Projects
                    </h3>

                    <p className="mt-3 text-gray-700 dark:text-gray-300">
                        Discover projects developed during my Software
                        Development studies, including coursework and
                        practical assignments.
                    </p>

                    <span className="mt-4 inline-block font-semibold text-purple-600">
                        Explore projects →
                    </span>
                </Link>

            </div>

            {/* Search and project results */}
            <section className="flex flex-col gap-6">

                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                            All Projects
                        </h2>

                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                            Search through all my projects by title,
                            description, or technology.
                        </p>
                    </div>
                </header>

                {/* Search input */}
                <Suspense
                    fallback={
                        <div className="h-12 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />
                    }
                >
                    <ProjectSearch />
                </Suspense>

                {/* Stream database results */}
                <Suspense
                    fallback={
                        <div className="animate-pulse rounded-xl border border-gray-200 p-6 dark:border-gray-700">
                            <div className="h-6 w-64 rounded bg-gray-200 dark:bg-gray-700" />
                            <div className="mt-4 h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
                            <div className="mt-2 h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
                        </div>
                    }
                >
                    <ProjectsResults searchParams={searchParams} />
                </Suspense>

            </section>
        </div>
    );
}
