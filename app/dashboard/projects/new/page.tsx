
import CreateProjectForm from "@/app/projects/create/create-project-form";

export default function NewProjectPage() {
    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
            <header>
                <h1 className="text-3xl font-bold">
                    Create a New Project
                </h1>

                <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Add a new project to your portfolio.
                </p>
            </header>

            <CreateProjectForm />
        </div>
    );
}
