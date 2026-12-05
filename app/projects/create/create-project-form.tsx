
"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createProject, type State } from "../actions";

const initialState: State = {
    errors: {},
    message: null,
};


export default function CreateProjectForm() {
    const [state, formAction, isPending] = useActionState(
        createProject,
        initialState
    );
    return (
        <form action={formAction} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <label htmlFor="title" className="font-medium">
                    Project Title
                </label>
                <input
                    id="title"
                    name="title"
                    type="text"
                    required
                    minLength={2}
                    placeholder="e.g. MandarinMe"
                    aria-describedby="title-error"
                    aria-invalid={!!state.errors?.title}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
                <div id="title-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.title?.map((error) => (
                        <p key={error} className="text-sm text-red-600">
                            {error}
                        </p>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="description" className="font-medium">
                    Description
                </label>
                <textarea
                    id="description"
                    name="description"
                    required
                    minLength={10}
                    rows={5}
                    placeholder="Describe your project..."
                    aria-describedby="description-error"
                    aria-invalid={!!state.errors?.description}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
                <div
                    id="description-error"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    {state.errors?.description?.map((error) => (
                        <p key={error} className="text-sm text-red-600">
                            {error}
                        </p>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="type" className="font-medium">
                    Project Type
                </label>
                <select
                    id="type"
                    name="type"
                    required
                    defaultValue="school"
                    aria-describedby="type-error"
                    aria-invalid={!!state.errors?.type}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                >
                    <option value="school">School Project</option>
                    <option value="opensource">Open Source</option>
                </select>
                <div id="type-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.type?.map((error) => (
                        <p key={error} className="text-sm text-red-600">
                            {error}
                        </p>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="technologies" className="font-medium">
                    Technologies
                </label>
                <input
                    id="technologies"
                    name="technologies"
                    type="text"
                    required
                    placeholder="React, Next.js, TypeScript"
                    aria-describedby="technologies-help technologies-error"
                    aria-invalid={!!state.errors?.technologies}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
                <p id="technologies-help" className="text-sm text-gray-500">
                    Separate each technology with a comma.
                </p>
                <div
                    id="technologies-error"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    {state.errors?.technologies?.map((error) => (
                        <p key={error} className="text-sm text-red-600">
                            {error}
                        </p>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="yearCompleted" className="font-medium">
                    Year Completed
                </label>
                <input
                    id="yearCompleted"
                    name="yearCompleted"
                    type="number"
                    required
                    min={2000}
                    placeholder="e.g. 2026"
                    aria-describedby="yearCompleted-error"
                    aria-invalid={!!state.errors?.yearCompleted}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
                <div
                    id="yearCompleted-error"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    {state.errors?.yearCompleted?.map((error) => (
                        <p key={error} className="text-sm text-red-600">
                            {error}
                        </p>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="link" className="font-medium">
                    GitHub / Project URL (optional)
                </label>
                <input
                    id="link"
                    name="link"
                    type="url"
                    placeholder="https://github.com/..."
                    aria-describedby="link-error"
                    aria-invalid={!!state.errors?.link}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
                <div id="link-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.link?.map((error) => (
                        <p key={error} className="text-sm text-red-600">
                            {error}
                        </p>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="demo_link" className="font-medium">
                    Live Demo URL (optional)
                </label>
                <input
                    id="demo_link"
                    name="demo_link"
                    type="url"
                    placeholder="https://..."
                    aria-describedby="demo_link-error"
                    aria-invalid={!!state.errors?.demo_link}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
                <div
                    id="demo_link-error"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    {state.errors?.demo_link?.map((error) => (
                        <p key={error} className="text-sm text-red-600">
                            {error}
                        </p>
                    ))}
                </div>
            </div>

            <div aria-live="polite" aria-atomic="true">
                {state.message && (
                    <p className="text-sm text-red-600">{state.message}</p>
                )}
            </div>

            <div className="flex flex-wrap gap-4">
                <button
                    type="submit"
                    disabled={isPending}
                    className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isPending ? "Saving..." : "Save Project"}
                </button>

                <Link
                    href="/dashboard/projects"
                    className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:hover:bg-gray-800"
                >
                    Cancel
                </Link>
            </div>
        </form>
    );
}
