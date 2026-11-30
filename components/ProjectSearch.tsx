
"use client";

import {
    useSearchParams,
    usePathname,
    useRouter,
} from "next/navigation";

import { useDebouncedCallback } from "use-debounce";

export default function ProjectSearch() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const handleSearch = useDebouncedCallback((term: string) => {
        const params = new URLSearchParams(searchParams.toString());

        // Reset pagination whenever a new search starts
        params.set("page", "1");

        if (term.trim()) {
            params.set("query", term.trim());
        } else {
            params.delete("query");
        }

        replace(`${pathname}?${params.toString()}`);
    }, 300);

    return (
        <div className="relative">
            <label htmlFor="project-search" className="sr-only">
                Search projects
            </label>

            <input
                key={searchParams.get("query") ?? ""}
                id="project-search"
                type="search"
                placeholder="Search projects..."
                defaultValue={searchParams.get("query") ?? ""}
                onChange={(event) => handleSearch(event.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />
        </div>
    );
}
