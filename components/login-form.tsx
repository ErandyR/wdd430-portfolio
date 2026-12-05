"use client";

import { useActionState } from "react";
import { authenticate } from "@/app/auth-actions";

export default function LoginForm() {
    const [errorMessage, formAction, isPending] = useActionState(
        authenticate,
        undefined
    );

    return (
        <form action={formAction} className="space-y-4">
            <div>
                <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium"
                >
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    required
                    className="w-full rounded-md border border-gray-300 p-2"
                />
            </div>

            <div>
                <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium"
                >
                    Password
                </label>
                <input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    required
                    minLength={8}
                    className="w-full rounded-md border border-gray-300 p-2"
                />
            </div>

            <input
                type="hidden"
                name="redirectTo"
                value="/dashboard"
            />

            <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">
                {isPending ? "Signing in..." : "Sign In"}
            </button>

            {errorMessage && (
                <p
                    className="text-sm text-red-600"
                    role="alert"
                    aria-live="polite"
                >
                    {errorMessage}
                </p>
            )}
        </form>
    );
}