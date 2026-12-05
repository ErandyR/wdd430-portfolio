import type { Metadata } from "next";
import { Suspense } from "react";
import SchoolProjectList from "@/components/SchoolProjectList";
import ProjectCardSkeleton from "@/components/ProjectCardSkeleton";

export const metadata: Metadata = {
    title: "School Projects",
    description:
        "Explore software development projects created during my academic studies, showcasing programming skills, software architecture, and practical experience.",
};

export default function SchoolProjectsPage() {
    return (
        <div className="flex flex-col gap-6">
            <header>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    School Projects
                </h2>

                <p className="mt-2 text-gray-600 dark:text-gray-300">
                    This section showcases projects developed as part of
                    my Software Development studies. These projects have
                    helped me strengthen my programming skills, understand
                    software architecture, and gain practical experience
                    working with different technologies.
                </p>
            </header>

            {/* Stream the project list independently */}
            <Suspense fallback={<ProjectCardSkeleton />}>
                <SchoolProjectList />
            </Suspense>
        </div>
    );
}
