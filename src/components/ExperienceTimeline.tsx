import type {Experience} from "@/data/experiences";
import CompanyMonogram from "@/components/CompanyMonogram";
import {companyPeriod, formatPeriod, groupByCompany, splitMetrics} from "@/lib/experience";
import {externalLinkProps} from "@/lib/links";

function Bullet({text}: { text: string }) {
    return (
        <li className="relative pl-4 before:absolute before:left-0 before:top-2.5 before:size-1 before:rounded-full before:bg-subtle">
            {splitMetrics(text).map((segment, index) =>
                segment.metric
                    ? <strong key={index} className="font-semibold text-foreground">{segment.value}</strong>
                    : segment.value
            )}
        </li>
    );
}

function Role({role, showDate}: { role: Experience; showDate: boolean }) {
    return (
        <li className="relative pl-8">
            <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 size-3 rounded-full border-2 border-accent bg-background"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="font-semibold text-foreground">{role.title}</h3>
                {showDate && <p className="shrink-0 font-mono text-xs text-subtle">{formatPeriod(role.start, role.end)}</p>}
            </div>

            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                {role.description.map((item) => <Bullet key={item} text={item}/>)}
            </ul>
        </li>
    );
}

type ExperienceTimelineProps = {
    experiences: Experience[];
};

export default function ExperienceTimeline({experiences}: ExperienceTimelineProps) {
    const groups = groupByCompany(experiences);

    return (
        <ol className="space-y-6">
            {groups.map((group) => (
                <li key={`${group.company}-${group.roles[0].start}`} className="rounded-2xl border border-line bg-surface p-5 sm:p-8 lg:grid lg:grid-cols-[260px_1fr] lg:gap-10">
                    <div className="flex items-center gap-4 lg:sticky lg:top-24 lg:self-start">
                        <CompanyMonogram company={group.company} className="flex size-11 rounded-xl text-lg"/>
                        <div>
                            <h2 className="text-lg font-semibold text-foreground">
                                <a
                                    href={group.roles[0].url}
                                    {...externalLinkProps(group.roles[0].url)}
                                    className="hover:text-accent transition-colors"
                                >
                                    {group.company}
                                </a>
                            </h2>
                            <p className="font-mono text-xs text-subtle">{companyPeriod(group)}</p>
                        </div>
                    </div>

                    <ol className="relative mt-6 space-y-8 lg:mt-0 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-line-strong">
                        {group.roles.map((role) => (
                            <Role key={role.title} role={role} showDate={group.roles.length > 1}/>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    );
}
