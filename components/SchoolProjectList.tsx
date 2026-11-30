
function getSchoolProjects() {
    // Temporary delay to simulate a slow data fetch
    //await new Promise((res) => setTimeout(res, 2000));

    // Simulated project data
    return {
        title: "Wellness Habit Tracker API",
        description:
            "A RESTful API designed to help users manage and track their wellness habits. This project focuses on backend development, database integration, authentication, and API documentation.",
        technologies: ["Node.js", "Express", "MongoDB", "JavaScript"],
        github: "https://github.com/ErandyR/wellness-habit-tracker-api",
    };
}

export default function SchoolProjectList() {
    const project = getSchoolProjects();

    return (
        <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <h3 className="text-xl font-bold text-brand">
                {project.title}
            </h3>

            <p className="mt-3 text-gray-600 dark:text-gray-300">
                {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                    <span
                        key={technology}
                        className="rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-800"
                    >
                        {technology}
                    </span>
                ))}
            </div>

            <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block font-semibold text-blue-600 hover:underline"
            >
                View on GitHub →
            </a>
        </article>
    );
}
