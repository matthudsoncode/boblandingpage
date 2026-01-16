import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Projects | Bob.The.Buildas",
    description: "Browse all projects by Bob.The.Buildas",
};

export default function ProjectsPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <section className="text-center py-16 md:py-24">
                <h1 className="text-3xl md:text-4xl mb-6 leading-relaxed">Projects</h1>
                <p className="text-xs md:text-sm text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
                    Coming soon
                </p>
                <div className="mt-8 pixel-border p-8 inline-block bg-[var(--bg-dark)]">
                    <p className="text-xs text-yellow-400">
                        Full project gallery is under construction
                    </p>
                </div>
            </section>
        </div>
    );
}
