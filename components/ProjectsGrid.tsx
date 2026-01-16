import type { ProjectCard } from "@/data/projects";

interface ProjectsGridProps {
    projects: ProjectCard[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
                <div
                    key={project.id}
                    className="pixel-border p-6 bg-[var(--bg-dark)] hover:bg-[#111] transition-colors"
                >
                    <h3 className="text-lg mb-4">{project.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {project.description}
                    </p>
                    {project.status === "coming-soon" && (
                        <div className="mt-4 text-xs text-yellow-400">Coming soon</div>
                    )}
                </div>
            ))}
        </div>
    );
}
