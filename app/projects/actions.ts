
"use server";

import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

// Validate project form data
const ProjectFormSchema = z.object({
    title: z.string().trim().min(2, "Title must have at least 2 characters."),
    description: z.string().trim().min(10, "Description must have at least 10 characters."),
    type: z.enum(["opensource", "school"]),
    technologies: z.string().trim().min(2, "Enter at least one technology."),
    link: z.union([z.string().url(), z.literal("")]),
    demo_link: z.union([z.string().url(), z.literal("")]),
});

// Convert FormData into validated project data
function validateProject(formData: FormData) {
    const rawData = {
        title: formData.get("title"),
        description: formData.get("description"),
        type: formData.get("type"),
        technologies: formData.get("technologies"),
        link: formData.get("link"),
        demo_link: formData.get("demo_link"),
    };

    const parsed = ProjectFormSchema.safeParse(rawData);

    if (!parsed.success) {
        throw new Error("Invalid project input.");
    }

    return {
        ...parsed.data,
        technologies: parsed.data.technologies
            .split(",")
            .map((technology) => technology.trim())
            .filter(Boolean),
        link: parsed.data.link || null,
        demo_link: parsed.data.demo_link || null,
    };
}

// Create a project
export async function createProject(formData: FormData) {
    const project = validateProject(formData);

    await sql`
        INSERT INTO projects (
            title,
            description,
            type,
            technologies,
            link,
            demo_link
        )
        VALUES (
            ${project.title},
            ${project.description},
            ${project.type},
            ARRAY(
                SELECT jsonb_array_elements_text(
                    ${JSON.stringify(project.technologies)}::jsonb
                )
            ),
            ${project.link},
            ${project.demo_link}
        )
    `;

    revalidatePath("/projects");
    redirect("/projects");
}

// Update a project
export async function updateProject(id: string, formData: FormData) {
    const projectId = Number(id);

    if (!Number.isSafeInteger(projectId) || projectId < 1) {
        throw new Error("Invalid project ID.");
    }

    const project = validateProject(formData);

    await sql`
        UPDATE projects
        SET
            title = ${project.title},
            description = ${project.description},
            type = ${project.type},
            technologies = ARRAY(
                SELECT jsonb_array_elements_text(
                    ${JSON.stringify(project.technologies)}::jsonb
                )
            ),
            link = ${project.link},
            demo_link = ${project.demo_link}
        WHERE id = ${projectId}
    `;

    revalidatePath("/projects");
    redirect("/projects");
}

// Delete a project
export async function deleteProject(id: string) {
    const projectId = Number(id);

    if (!Number.isSafeInteger(projectId) || projectId < 1) {
        throw new Error("Invalid project ID.");
    }

    await sql`
        DELETE FROM projects
        WHERE id = ${projectId}
    `;

    revalidatePath("/projects");
    redirect("/projects");
}
