import Image from "next/image";
import {ArrowUpRightIcon} from "@heroicons/react/20/solid";
import Card from "@/components/Card";
import Tag from "@/components/Tag";
import {externalLinkProps} from "@/lib/links";
import type {Project} from "@/data/projects";

function repoSlug(url: string) {
    return url.replace(/^https?:\/\/(www\.)?github\.com\//, "");
}

function Preview({project, eager}: { project: Project; eager?: boolean }) {
    if (project.image) {
        return (
            <Image
                src={project.image}
                alt=""
                fill
                loading={eager ? "eager" : undefined}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
            />
        );
    }

    return (
        <div className="flex size-full flex-col justify-between bg-[radial-gradient(circle_at_30%_20%,rgb(59_130_246/0.18),transparent_60%)] p-5">
            <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/15"/>
                <span className="size-2.5 rounded-full bg-white/15"/>
                <span className="size-2.5 rounded-full bg-white/15"/>
            </div>
            <div className="space-y-1 font-mono text-sm">
                <p className="text-muted">
                    <span className="text-accent">$</span> git clone {repoSlug(project.url)}
                </p>
                <p className="text-subtle">
                    <span aria-hidden="true">→ </span>{project.technologies.slice(0, 3).join(" · ")}
                </p>
            </div>
        </div>
    );
}

type ProjectCardProps = {
    project: Project;
    /** Load the screenshot eagerly. Set it on the card whose image is the page's LCP. */
    eager?: boolean;
    /** The title's heading level, one below the heading the card sits under. */
    headingLevel?: "h2" | "h3";
};

export default function ProjectCard({project, eager, headingLevel: Title = "h3"}: ProjectCardProps) {
    return (
        <Card padded={false} className="flex h-full flex-col">
            <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-background">
                <Preview project={project} eager={eager}/>
            </div>

            <div className="flex grow flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                    <Title className="font-semibold text-foreground">
                        <a
                            href={project.url}
                            {...externalLinkProps(project.url)}
                            className="stretched-link"
                        >
                            {project.title}
                        </a>
                    </Title>
                    <ArrowUpRightIcon
                        aria-hidden="true"
                        className="size-5 shrink-0 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                </div>
                <p className="mt-2 grow text-sm leading-6 text-muted">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                    ))}
                </div>
            </div>
        </Card>
    );
}
