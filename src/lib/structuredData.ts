import {profile} from "@/data/profile";
import {socialLinks} from "@/data/social";
import type {Tool} from "@/data/tools";
import {isExternalUrl} from "@/lib/links";
import {siteUrl} from "@/lib/metadata";

const absolute = (path: string) => new URL(path, siteUrl).href;

const person = {
    "@type": "Person",
    name: profile.name,
    url: absolute("/"),
};

/** schema.org Person for the home page: who the site is about, and their profiles elsewhere. */
export const personJsonLd = {
    "@context": "https://schema.org",
    ...person,
    jobTitle: profile.role,
    description: profile.tagline,
    image: absolute(profile.photo),
    // Profile pages only, not the mailto link
    sameAs: socialLinks.map((link) => link.href).filter(isExternalUrl),
};

/** schema.org WebApplication for a tool page: a free tool that runs in the browser. */
export function toolJsonLd({title, description, url}: Tool) {
    return {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: title,
        description,
        url: absolute(url),
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        offers: {"@type": "Offer", price: "0", priceCurrency: "USD"},
        author: person,
    };
}
