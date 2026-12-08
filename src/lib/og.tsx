import {readFile} from "node:fs/promises";
import {join} from "node:path";
import type {ReactNode} from "react";
import {profile} from "@/data/profile";
import {colors} from "@/lib/theme";

export const ogSize = {width: 1200, height: 630};

/** The profile photo as a data URL, since generated images can't load files by path. */
export async function loadProfilePhoto() {
    const photo = await readFile(join(process.cwd(), "public", profile.photo));
    return `data:image/png;base64,${photo.toString("base64")}`;
}

type OgFrameProps = {
    /** Shown in the top corner after "~/", e.g. "minhajul.info/tools". */
    path: string;
    children: ReactNode;
};

/** The branded backdrop shared by the site's generated share images. */
export function OgFrame({path, children}: OgFrameProps) {
    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: 72,
                background: `radial-gradient(ellipse 80% 60% at 50% -10%, ${colors.glow}, ${colors.background})`,
                color: colors.foreground,
            }}
        >
            <div style={{position: "absolute", top: 72, left: 72, display: "flex", fontSize: 28, color: colors.muted}}>
                <span style={{color: colors.accent}}>~/</span>{path}
            </div>
            {children}
        </div>
    );
}

type OgToolCardProps = {
    title: string;
    tagline: string;
    /** Short selling points, shown as pill badges under the tagline. */
    features: string[];
    /** Width cap for the title column, so long titles wrap before the preview. */
    maxWidth?: number;
    /** A mock of the tool on the right, so the card shows what the tool does. */
    children: ReactNode;
};

/** A tool's share image: its title, tagline and feature badges beside a preview of the tool. */
export function OgToolCard({title, tagline, features, maxWidth = 560, children}: OgToolCardProps) {
    return (
        <OgFrame path="minhajul.info/tools">
            <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 40}}>
                <div style={{display: "flex", flexDirection: "column", maxWidth}}>
                    <div style={{fontSize: 68, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05}}>{title}</div>
                    <div style={{fontSize: 28, color: colors.muted, marginTop: 24, lineHeight: 1.4}}>{tagline}</div>
                    <div style={{display: "flex", gap: 12, marginTop: 36}}>
                        {features.map(feature => (
                            <div
                                key={feature}
                                style={{
                                    display: "flex",
                                    padding: "8px 18px",
                                    borderRadius: 999,
                                    border: `2px solid ${colors.lineStrong}`,
                                    fontSize: 22,
                                    color: colors.foreground,
                                }}
                            >
                                {feature}
                            </div>
                        ))}
                    </div>
                </div>
                {children}
            </div>
        </OgFrame>
    );
}
