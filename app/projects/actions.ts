
"use server";

import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth } from "@/auth";

// Verify that the user is authenticated before performing mutations
async function requireOwnerSession() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    return session;
}

// Validate project form data
const ProjectFormSchema = z.object({
    title: z.string().trim().min(2, "Title must have at least 2 characters."),
    description: z.string().trim().min(10, "Description must have at least 10 characters."),
    type: z.enum(["opensource", "school"]),
    technologies: z.string().trim().min(2, "Enter at least one technology."),
    link: z.union([z.string().url(), z.literal("")]),
    demo_link: z.union([z.string().url(), z.literal("")]),
    yearCompleted: z.coerce
        .number()
        .int("Year must be a whole number.")
        .gte(2000, "Year must be 2000 or later.")
        .lte(
            new Date().getFullYear(),
            `Year cannot be greater than ${new Date().getFullYear()}.`
        ),
});

// Validate new project form data
const CreateProjectSchema = z.object({
    title: z.string().trim().min(2, "Title must have at least 2 characters."),
    description: z.string().trim().min(10, "Description must have at least 10 characters."),
    type: z.enum(["opensource", "school"]),
    technologies: z.string().trim().min(2, "Enter at least one technology."),
    link: z.union([z.string().url(), z.literal("")]),
    demo_link: z.union([z.string().url(), z.literal("")]),
    yearCompleted: z.coerce
        .number()
        .int("Year must be a whole number.")
        .gte(2000, "Year must be 2000 or later.")
        .lte(new Date().getFullYear(), `Year cannot be greater than ${new Date().getFullYear()}.`),
});

// State returned by the create project action
export type State = {
    errors?: {
        title?: string[];
        description?: string[];
        type?: string[];
        technologies?: string[];
        link?: string[];
        demo_link?: string[];
        yearCompleted?: string[];
    };
    message?: string | null;
};

// Convert FormData into validated project data
function validateProject(formData: FormData) {
    const rawData = {
        title: formData.get("title"),
        description: formData.get("description"),
        type: formData.get("type"),
        technologies: formData.get("technologies"),
        link: formData.get("link"),
        demo_link: formData.get("demo_link"),
        yearCompleted: formData.get("yearCompleted"),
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
export async function createProject(
    prevState: State,
    formData: FormData
): Promise<State> {
    await requireOwnerSession();

    const validatedFields = CreateProjectSchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
        type: formData.get("type"),
        technologies: formData.get("technologies"),
        link: formData.get("link"),
        demo_link: formData.get("demo_link"),
        yearCompleted: formData.get("yearCompleted"),
    });

    // Return field-level validation errors
    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Missing or invalid fields. Failed to create project.",
        };
    }

    const {
        title,
        description,
        type,
        technologies,
        link,
        demo_link,
        yearCompleted,
    } = validatedFields.data;

    const projectTechnologies = technologies
        .split(",")
        .map((technology) => technology.trim())
        .filter(Boolean);

    try {
        await sql`
            INSERT INTO projects (
                title,
                description,
                type,
                technologies,
                link,
                demo_link,
                year_completed
            )
            VALUES (
                ${title},
                ${description},
                ${type},
                ARRAY(
                    SELECT jsonb_array_elements_text(
                        ${JSON.stringify(projectTechnologies)}::jsonb
                    )
                ),
                ${link || null},
                ${demo_link || null},
                ${yearCompleted}
            )
        `;
    } catch {
        return {
            message: "Database Error: Failed to create project.",
        };
    }

    revalidatePath("/projects");
    revalidatePath("/dashboard/projects");
    redirect("/dashboard/projects");
}

// Update a project
export async function updateProject(id: string, formData: FormData) {
    await requireOwnerSession();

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
            demo_link = ${project.demo_link},
            year_completed = ${project.yearCompleted}
        WHERE id = ${projectId}
    `;

    revalidatePath("/projects");
    revalidatePath("/dashboard/projects");
    redirect("/dashboard/projects");
}

// Delete a project
export async function deleteProject(id: string) {
    await requireOwnerSession();

    const projectId = Number(id);

    if (!Number.isSafeInteger(projectId) || projectId < 1) {
        throw new Error("Invalid project ID.");
    }

    await sql`
        DELETE FROM projects
        WHERE id = ${projectId}
    `;

    revalidatePath("/projects");
    revalidatePath("/dashboard/projects");
    redirect("/dashboard/projects");
}
