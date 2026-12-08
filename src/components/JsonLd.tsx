/** Structured data for search engines, rendered as Next's JSON-LD guide recommends. */
export default function JsonLd({data}: { data: Record<string, unknown> }) {
    return (
        <script
            type="application/ld+json"
            // Escape "<" so no string in the data can close the script tag early
            dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, "\\u003c")}}
        />
    );
}
