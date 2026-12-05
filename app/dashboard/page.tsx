import { Suspense } from "react";
import { auth } from "@/auth";
import SignOutButton from "@/components/sign-out-button";

async function DashboardContent() {
    const session = await auth();

    return (
        <>
            <h1 className="mb-4 text-3xl font-bold">
                Dashboard
            </h1>

            <p className="text-gray-700">
                Welcome, {session?.user?.name}!
            </p>

            <p className="mt-2 text-gray-600">
                You are successfully authenticated.
            </p>

            <div className="mt-6">
                <SignOutButton />
            </div>
        </>
    );
}

export default function DashboardPage() {
    return (
        <main className="mx-auto w-full max-w-5xl px-6 py-12">
            <Suspense
                fallback={
                    <p className="text-gray-600">
                        Loading dashboard...
                    </p>
                }
            >
                <DashboardContent />
            </Suspense>
        </main>
    );
}