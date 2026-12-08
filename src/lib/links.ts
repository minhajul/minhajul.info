/** An http(s) link to another site, as opposed to mailto:, tel: or an internal path. */
export const isExternalUrl = (href: string) => /^https?:\/\//.test(href);

/** Open http(s) links in a new tab; leave mailto:, tel: and internal links alone. */
export function externalLinkProps(href: string) {
    return isExternalUrl(href) ? {target: "_blank", rel: "noopener noreferrer"} : {};
}
