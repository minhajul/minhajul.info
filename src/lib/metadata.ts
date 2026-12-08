import type {Metadata} from "next";
import {profile} from "@/data/profile";
import {ogSize} from "@/lib/og";

export const siteTitle = `${profile.name} — ${profile.role}`;
export const siteDescription = "Full-stack & DevOps engineer building scalable backend systems and the AWS and Kubernetes infrastructure that runs them, with PHP, Go and Next.js.";

/** The site's origin, for absolute URLs. NEXT_PUBLIC_SITE_URL overrides it, e.g. for local builds. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://minhajul.info";

// Next replaces a parent's openGraph/twitter object instead of merging it, so any
// segment that sets its own spreads these in to keep the site-wide fields. Their title
// and description are left out: Next fills them in from each page's own.
export const siteOpenGraph = {
    siteName: profile.name,
    type: "website",
    locale: "en_US",
} satisfies Metadata["openGraph"];

const twitterHandle = "@minhaj_cse";

export const siteTwitter = {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
} satisfies Metadata["twitter"];

// The site's share image (src/app/opengraph-image.tsx). A page that sets its own openGraph
// loses the inherited image, so pages without a share image of their own name it explicitly.
const siteImage = {url: "/opengraph-image", alt: siteTitle, type: "image/png", ...ogSize};

type Page = {
    /** Leave out on the home page, whose title is the site title itself. */
    title?: string;
    description: string;
    /** The page's path, e.g. "/projects". */
    url: string;
    /** The page has its own opengraph-image file, which explicit images would override. */
    ownImage?: boolean;
};

/** Title, description, canonical URL and share image for a page. Next copies the title and description into the share cards. */
export function pageMetadata({title, description, url, ownImage}: Page): Metadata {
    return {
        ...(title && {title}),
        description,
        alternates: {canonical: url},
        openGraph: {...siteOpenGraph, url, ...(!ownImage && {images: siteImage})},
    };
}
