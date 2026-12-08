import type {Metadata} from "next";
import {profile} from "@/data/profile";
import {alt, contentType, size} from "@/app/opengraph-image";

export const siteTitle = `${profile.name} — ${profile.role}`;
export const siteDescription = "Full-stack & DevOps engineer building scalable backend systems and the AWS and Kubernetes infrastructure that runs them, with PHP, Go and Next.js.";

/** The site's origin, for absolute URLs. NEXT_PUBLIC_SITE_URL overrides it, e.g. for local builds. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://minhajul.info";

// Next replaces a parent's openGraph/twitter object instead of merging it, so any
// segment that sets its own spreads these in to keep the site-wide fields.
export const siteOpenGraph = {
    siteName: profile.name,
    type: "website",
    locale: "en_US",
} satisfies Metadata["openGraph"];

export const siteTwitter = {
    card: "summary_large_image",
    site: "@minhaj_cse",
    creator: "@minhaj_cse",
} satisfies Metadata["twitter"];

// The site's share image (src/app/opengraph-image.tsx). A page that sets its own openGraph
// loses the inherited image, so pages without a share image of their own name it explicitly.
const siteImage = {url: "/opengraph-image", alt, type: contentType, ...size};

type Page = {
    /** Leave out on the home page, whose title is the site title itself. */
    title?: string;
    description: string;
    /** The page's path, e.g. "/projects". */
    url: string;
    /** The page has its own opengraph-image file, which explicit images would override. */
    ownImage?: boolean;
};

/** Title, description, canonical URL and share cards for a page. */
export function pageMetadata({title, description, url, ownImage}: Page): Metadata {
    // Share cards get the same full title as the browser tab
    const shareTitle = title ? `${title} | ${profile.name}` : siteTitle;
    return {
        ...(title && {title}),
        description,
        alternates: {canonical: url},
        openGraph: {...siteOpenGraph, title: shareTitle, description, url, ...(!ownImage && {images: siteImage})},
        twitter: {...siteTwitter, title: shareTitle, description},
    };
}
