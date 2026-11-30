
export default function ProjectCardSkeleton() {
    return (
        <article className="animate-pulse rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            {/* Project Title */}
            <div className="h-6 w-64 rounded bg-gray-200 dark:bg-gray-700" />

            {/* Project Description */}
            <div className="mt-3 space-y-2">
                <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-4 w-4/6 rounded bg-gray-200 dark:bg-gray-700" />
            </div>

            {/* Technology Badges */}
            <div className="mt-4 flex flex-wrap gap-2">
                <div className="h-7 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
                <div className="h-7 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
                <div className="h-7 w-24 rounded-full bg-gray-200 dark:bg-gray-700" />
                <div className="h-7 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
            </div>

            {/* GitHub Link */}
            <div className="mt-5 h-5 w-36 rounded bg-gray-200 dark:bg-gray-700" />
        </article>
    );
}
