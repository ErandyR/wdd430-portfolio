import { NextResponse } from "next/server";
import { connection } from "next/server";
import { getProjects } from "@/lib/projects-db";

export async function GET() {
    await connection();

    try {
        const projects = await getProjects();
        return NextResponse.json(projects);
    } catch (error) {
        console.error("Failed to fetch projects:", error);

        return NextResponse.json(
            { error: "Failed to fetch projects" },
            { status: 500 }
        );
    }
}