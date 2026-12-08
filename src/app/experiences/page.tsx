import Heading from "@/components/Heading";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import {experiences} from '@/data/experiences';
import {pageMetadata} from "@/lib/metadata";

export const metadata = pageMetadata({
    title: "Experience",
    description: "Over a decade of building and running production software across backend, cloud, and DevOps.",
    url: "/experiences",
});

export default function Page() {
    return (
        <div>
            <Heading
                title="Experience"
                subtitle="Over a decade of building and running production software"
            />

            <ExperienceTimeline experiences={experiences}/>
        </div>
    )
}
