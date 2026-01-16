export interface ProjectCard {
    id: string;
    title: string;
    description: string;
    status: "coming-soon" | "in-progress" | "completed";
    imageUrl?: string;
}

export const projects: ProjectCard[] = [
    {
        id: "project-1",
        title: "Project Alpha",
        description: "Coming soon",
        status: "coming-soon",
    },
    {
        id: "project-2",
        title: "Project Beta",
        description: "Coming soon",
        status: "coming-soon",
    },
    {
        id: "project-3",
        title: "Project Gamma",
        description: "Coming soon",
        status: "coming-soon",
    },
];
