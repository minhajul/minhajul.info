import {colors} from "@/lib/theme";

// Colour-coded like jwt.io: header, payload and signature each get their own accent.
// Shared by the decoder, its guide and its share image so they always match.
// `hex` is the same colour as `text`/`dot` for the share image, which can't use Tailwind classes.
// Keep the class names written out in full so Tailwind can find them.
export const JWT_SEGMENTS = {
    header: {label: "Header", hint: "Algorithm & token type", text: "text-rose-400", dot: "bg-rose-400", hex: "#fb7185"},
    payload: {label: "Payload", hint: "Data & claims", text: "text-violet-400", dot: "bg-violet-400", hex: "#a78bfa"},
    signature: {label: "Signature", hint: "Not verified", text: "text-accent", dot: "bg-accent", hex: colors.accent},
};

export type JwtSegment = keyof typeof JWT_SEGMENTS;
