export default function Loading() {
    return (
        <div className="flex flex-col gap-6 animate-pulse">
            {/* Page Header Skeleton */}
            <header className="space-y-3">
                <div className="h-8 w-64 rounded bg-gray-200 dark:bg-gray-700" />

                <div className="space-y-2">
                    <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
                    <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
                    <div className="h-4 w-4/6 rounded bg-gray-200 dark:bg-gray-700" />
                </div>
            </header>

            {/* Project Card Skeleton */}
            <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                <div className="space-y-4">
                    {/* Project Title */}
                    <div className="h-6 w-40 rounded bg-gray-200 dark:bg-gray-700" />

                    {/* Project Description */}
                    <div className="space-y-2">
                        <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
                        <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
                        <div className="h-4 w-4/6 rounded bg-gray-200 dark:bg-gray-700" />
                    </div>

                    {/* Technology Badges */}
                    <div className="flex flex-wrap gap-2">
                        <div className="h-7 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
                        <div className="h-7 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
                        <div className="h-7 w-24 rounded-full bg-gray-200 dark:bg-gray-700" />
                        <div className="h-7 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
                    </div>

                    {/* GitHub Link */}
                    <div className="h-5 w-36 rounded bg-gray-200 dark:bg-gray-700" />
                </div>
            </article>
        </div>
    );
}