
import { Suspense } from "react";
import { redirect } from "next/navigation";

interface EditProjectPageProps {
    params: Promise<{ id: string }>;
}

async function RedirectToDashboard({
    params,
}: EditProjectPageProps): Promise<never> {
    const { id } = await params;

    redirect(`/dashboard/projects/${id}/edit`);
}

export default function EditProjectPage({
    params,
}: EditProjectPageProps) {
    return (
        <Suspense fallback={<p>Redirecting...</p>}>
            <RedirectToDashboard params={params} />
        </Suspense>
    );
}
