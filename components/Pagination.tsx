
"use client";

import Link from "next/link";

import {
    usePathname,
    useSearchParams,
} from "next/navigation";

interface PaginationProps {
    totalPages: number;
    currentPage: number;
}

export default function Pagination({
    totalPages,
    currentPage,
}: PaginationProps) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    function createPageURL(pageNumber: number) {
        const params = new URLSearchParams(searchParams.toString());

        params.set("page", pageNumber.toString());

        return `${pathname}?${params.toString()}`;
    }

    if (totalPages <= 1) {
        return null;
    }

    return (
        <nav
            aria-label="Pagination"
            className="mt-8 flex items-center justify-center gap-4"
        >
            {currentPage > 1 ? (
                <Link
                    href={createPageURL(currentPage - 1)}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                >
                    Previous
                </Link>
            ) : (
                <span className="cursor-not-allowed rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-400 dark:border-gray-800">
                    Previous
                </span>
            )}

            <span className="text-sm text-gray-600 dark:text-gray-300">
                Page {currentPage} of {totalPages}
            </span>

            {currentPage < totalPages ? (
                <Link
                    href={createPageURL(currentPage + 1)}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                >
                    Next
                </Link>
            ) : (
                <span className="cursor-not-allowed rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-400 dark:border-gray-800">
                    Next
                </span>
            )}
        </nav>
    );
}
