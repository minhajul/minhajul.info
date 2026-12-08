import Heading from "@/components/Heading";
import ProjectCard from "@/components/ProjectCard";
import {projects} from "@/data/projects";
import {pageMetadata} from "@/lib/metadata";

export const metadata = pageMetadata({
    title: "Projects",
    description: "Open-source work exploring distributed systems, observability, and platform engineering.",
    url: "/projects",
});

const sortedProjects = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

// Featured projects have no screenshot, so the first card with one is the page's LCP: don't lazy-load it.
const lcpProjectUrl = sortedProjects.find((project) => project.image)?.url;

export default function Projects() {
    return (
        <div>
            <Heading
                title="Projects"
                subtitle="Open-source work exploring distributed systems, observability, and platform engineering"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {sortedProjects.map((project) => (
                    <ProjectCard key={project.url} project={project} eager={project.url === lcpProjectUrl} headingLevel="h2"/>
                ))}
            </div>
        </div>
    )
}
