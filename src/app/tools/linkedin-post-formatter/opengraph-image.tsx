import {ImageResponse} from "next/og";
import {profile} from "@/data/profile";
import {linkedInPostFormatter} from "@/data/tools";
import {colors} from "@/lib/theme";
import {loadProfilePhoto, OgToolCard, ogSize} from "@/lib/og";

export const alt = `${linkedInPostFormatter.title} — a free tool by ${profile.name}`;
export const size = ogSize;
export const contentType = "image/png";

const FEATURES = ["Free", "No sign-up", "Live preview"];

export default async function Image() {
    const photoSrc = await loadProfilePhoto();

    return new ImageResponse(
        (
            <OgToolCard
                title={linkedInPostFormatter.title}
                tagline="Bold, italic, underline and lists, with a live preview of your post."
                features={FEATURES}
            >
                {/* A mock post, so the card shows what the tool does */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        width: 440,
                        padding: 28,
                        borderRadius: 24,
                        background: colors.surface,
                        border: `2px solid ${colors.lineStrong}`,
                        fontSize: 20,
                        lineHeight: 1.5,
                    }}
                >
                    <div style={{display: "flex", alignItems: "center", gap: 14}}>
                        <img
                            src={photoSrc}
                            alt=""
                            width={56}
                            height={56}
                            style={{borderRadius: 999, background: colors.background, objectFit: "cover"}}
                        />
                        <div style={{display: "flex", flexDirection: "column"}}>
                            <div style={{fontSize: 20, fontWeight: 700}}>{profile.name}</div>
                            <div style={{fontSize: 16, color: colors.subtle}}>{profile.role}</div>
                        </div>
                    </div>
                    <div style={{display: "flex", marginTop: 20, fontWeight: 700}}>I just launched my new project</div>
                    <div style={{display: "flex", marginTop: 12, color: colors.muted}}>
                        Here are 3 key lessons I learned along the way:
                    </div>
                    <div style={{display: "flex", flexDirection: "column", marginTop: 8, color: colors.muted}}>
                        <div style={{display: "flex"}}>1. Consistency beats perfection</div>
                        <div style={{display: "flex", justifyContent: "space-between"}}>
                            <span>2. Community is everything</span>
                            <span style={{color: colors.subtle}}>...more</span>
                        </div>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginTop: 20,
                            paddingTop: 16,
                            borderTop: `2px solid ${colors.line}`,
                            fontSize: 17,
                            color: colors.subtle,
                        }}
                    >
                        <span>Like</span>
                        <span>Comment</span>
                        <span>Repost</span>
                        <span>Send</span>
                    </div>
                </div>
            </OgToolCard>
        ),
        size
    );
}
