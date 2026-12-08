import {readFile} from "node:fs/promises";
import {join} from "node:path";
import type {CSSProperties, ReactNode} from "react";
import {profile} from "@/data/profile";
import type {Tool} from "@/data/tools";
import {colors} from "@/lib/theme";

export const ogSize = {width: 1200, height: 630};

/** A tool share image's alt text. */
export const toolOgAlt = (tool: Tool) => `${tool.title} — a free tool by ${profile.name}`;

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

// The title column and the preview panel share this width, so a wider panel narrows the title
const ROW_WIDTH = 1000;

const panel: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    width: 440,
    padding: 28,
    borderRadius: 24,
    background: colors.surface,
    border: `2px solid ${colors.lineStrong}`,
    fontSize: 20,
    lineHeight: 1.5,
};

type OgToolCardProps = {
    title: string;
    tagline: string;
    /** The tool's own selling point, shown as a badge after "Free" and "No sign-up". */
    feature: string;
    /** Overrides for the preview panel, such as a wider width. */
    panelStyle?: CSSProperties;
    /** A mock of the tool, shown in a panel on the right so the card shows what the tool does. */
    children: ReactNode;
};

/** A tool's share image: its title, tagline and feature badges beside a preview of the tool. */
export function OgToolCard({title, tagline, feature, panelStyle, children}: OgToolCardProps) {
    const panelStyles = {...panel, ...panelStyle};
    return (
        <OgFrame path="minhajul.info/tools">
            <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 40}}>
                <div style={{display: "flex", flexDirection: "column", maxWidth: ROW_WIDTH - Number(panelStyles.width)}}>
                    <div style={{fontSize: 68, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05}}>{title}</div>
                    <div style={{fontSize: 28, color: colors.muted, marginTop: 24, lineHeight: 1.4}}>{tagline}</div>
                    <div style={{display: "flex", gap: 12, marginTop: 36}}>
                        {["Free", "No sign-up", feature].map(badge => (
                            <div
                                key={badge}
                                style={{
                                    display: "flex",
                                    padding: "8px 18px",
                                    borderRadius: 999,
                                    border: `2px solid ${colors.lineStrong}`,
                                    fontSize: 22,
                                    color: colors.foreground,
                                }}
                            >
                                {badge}
                            </div>
                        ))}
                    </div>
                </div>
                <div style={panelStyles}>{children}</div>
            </div>
        </OgFrame>
    );
}
