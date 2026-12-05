
import { sql } from "@vercel/postgres";

const ITEMS_PER_PAGE = 6;

export interface Project {
    id: number;
    title: string;
    description: string;
    type: "opensource" | "school";
    technologies: string[];
    link: string | null;
    demo_link: string | null;
    year_completed: number | null;
}

// Validate and normalize search query
function sanitizeQuery(query: string): string {
    return query.trim().slice(0, 100).replace(/\s+/g, " ");
}

// Validate page number
function sanitizePage(currentPage: number): number {
    if (!Number.isInteger(currentPage) || currentPage < 1) {
        return 1;
    }

    return currentPage;
}

// Retrieve all projects
export async function getProjects(): Promise<Project[]> {
    const { rows } = await sql<Project>`
        SELECT *
        FROM projects
        ORDER BY id ASC
    `;

    return rows;
}

// Retrieve projects by type
export async function getProjectsByType(
    type: Project["type"]
): Promise<Project[]> {
    const { rows } = await sql<Project>`
        SELECT *
        FROM projects
        WHERE type = ${type}
        ORDER BY id ASC
    `;

    return rows;
}

// Retrieve a single project by ID
export async function getProjectById(
    id: number
): Promise<Project | null> {
    const { rows } = await sql<Project>`
        SELECT *
        FROM projects
        WHERE id = ${id}
        LIMIT 1
    `;

    return rows[0] ?? null;
}

// Retrieve filtered and paginated projects
export async function fetchFilteredProjects(
    query: string,
    currentPage: number
): Promise<Project[]> {
    const safeQuery = sanitizeQuery(query);
    const safePage = sanitizePage(currentPage);

    const offset = (safePage - 1) * ITEMS_PER_PAGE;
    const searchTerm = `%${safeQuery}%`;

    const { rows } = await sql<Project>`
        SELECT *
        FROM projects
        WHERE
            title ILIKE ${searchTerm}
            OR description ILIKE ${searchTerm}
            OR EXISTS (
                SELECT 1
                FROM unnest(technologies) AS technology
                WHERE technology ILIKE ${searchTerm}
            )
        ORDER BY id ASC
        LIMIT ${ITEMS_PER_PAGE}
        OFFSET ${offset}
    `;

    return rows;
}

// Calculate the total number of pages
export async function fetchProjectsPages(
    query: string
): Promise<number> {
    const safeQuery = sanitizeQuery(query);
    const searchTerm = `%${safeQuery}%`;

    const { rows } = await sql<{ count: string }>`
        SELECT COUNT(*) AS count
        FROM projects
        WHERE
            title ILIKE ${searchTerm}
            OR description ILIKE ${searchTerm}
            OR EXISTS (
                SELECT 1
                FROM unnest(technologies) AS technology
                WHERE technology ILIKE ${searchTerm}
            )
    `;

    const totalProjects = Number(rows[0].count);

    return Math.ceil(totalProjects / ITEMS_PER_PAGE);
}
