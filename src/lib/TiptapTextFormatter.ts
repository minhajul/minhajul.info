import type {JSONContent} from '@tiptap/core';

// LinkedIn rejects posts longer than this
export const LINKEDIN_CHARACTER_LIMIT = 3000;

type UnicodeStyle = 'bold' | 'italic' | 'boldItalic';

// Code points of 'A', 'a' and '0' in the Mathematical Sans-Serif blocks, which LinkedIn renders like real formatting
const unicodeOffsets: Record<UnicodeStyle, {upper: number; lower: number; digit?: number}> = {
    bold: {upper: 0x1D5D4, lower: 0x1D5EE, digit: 0x1D7EC},
    italic: {upper: 0x1D608, lower: 0x1D622},
    // There are no bold-italic digits, so fall back to bold ones
    boldItalic: {upper: 0x1D63C, lower: 0x1D656, digit: 0x1D7EC},
};

const COMBINING_UNDERLINE = '\u0332';
const COMBINING_STRIKETHROUGH = '\u0336';

const graphemes = new Intl.Segmenter();

/**
 * Converts a string to its Unicode-formatted equivalent.
 * @param {string} text The input string.
 * @param {UnicodeStyle} style The style to apply.
 * @returns {string} The Unicode-formatted string.
 */
function applyUnicodeStyle(text: string, style: UnicodeStyle): string {
    const {upper, lower, digit} = unicodeOffsets[style];

    return Array.from(text, char => {
        if (char >= 'A' && char <= 'Z') return String.fromCodePoint(upper + char.charCodeAt(0) - 65);
        if (char >= 'a' && char <= 'z') return String.fromCodePoint(lower + char.charCodeAt(0) - 97);
        if (digit && char >= '0' && char <= '9') return String.fromCodePoint(digit + char.charCodeAt(0) - 48);
        return char;
    }).join('');
}

/**
 * Draws a line under or through text by appending a combining mark to every character.
 * Works per grapheme so emojis made of several code points stay intact.
 */
function applyCombiningMark(text: string, mark: string): string {
    return Array.from(graphemes.segment(text), ({segment}) => segment + mark).join('');
}

function formatTextNode(node: JSONContent): string {
    let text = node.text || '';
    const marks = new Set(node.marks?.map(mark => mark.type));
    const isBold = marks.has('bold');
    const isItalic = marks.has('italic');

    if (isBold && isItalic) {
        text = applyUnicodeStyle(text, 'boldItalic');
    } else if (isBold) {
        text = applyUnicodeStyle(text, 'bold');
    } else if (isItalic) {
        text = applyUnicodeStyle(text, 'italic');
    }

    if (marks.has('underline')) {
        text = applyCombiningMark(text, COMBINING_UNDERLINE);
    }
    if (marks.has('strike')) {
        text = applyCombiningMark(text, COMBINING_STRIKETHROUGH);
    }

    return text;
}

const linkHref = (node: JSONContent): string | undefined =>
    node.marks?.find(mark => mark.type === 'link')?.attrs?.href;

/** Drops what a link's text usually leaves out, so "example.com" matches "https://example.com/". */
const bareUrl = (url: string) => url.trim().replace(/^(https?:\/\/|mailto:)/i, '').replace(/\/$/, '');

/**
 * Converts a block's text. LinkedIn can't hide a URL behind text, so each link's URL is
 * written out after it: "my article (https://example.com)".
 */
function formatInline(nodes: JSONContent[]): string {
    let text = '';
    let linkText = '';

    nodes.forEach((node, index) => {
        // Shift+Enter inserts a line break without starting a new paragraph
        const part = node.type === 'hardBreak' ? '\n' : formatTextNode(node);
        text += part;

        const href = linkHref(node);
        if (!href) return;

        // Bold or italic inside a link splits it into several nodes, so wait for the last one
        linkText += part;
        if (nodes[index + 1] && linkHref(nodes[index + 1]) === href) return;

        // Links typed out in full already show their URL, and relative ones lead nowhere on LinkedIn
        if (/^(https?:|mailto:)/i.test(href) && bareUrl(linkText) !== bareUrl(href)) {
            const url = ` (${href.replace(/^mailto:/i, '')})`;
            // Keep any space at the end of the link's text after the URL
            text = text.trimEnd() + url + text.slice(text.trimEnd().length);
        }
        linkText = '';
    });

    return text;
}

const isList = (node: JSONContent) => node.type === 'bulletList' || node.type === 'orderedList';

// An em space, because ordinary spaces at the start of a line can get collapsed
const LIST_INDENT = '\u2003';

/** Converts a list to one line per item, indenting the lists nested inside it. */
function formatList(list: JSONContent, depth = 0): string {
    const start = list.attrs?.start ?? 1;
    const bullet = depth === 0 ? '•' : '◦';

    return (list.content || []).map((listItem, index) => {
        const marker = list.type === 'bulletList' ? bullet : `${start + index}.`;
        const body = (listItem.content || []).map((block, blockIndex) => {
            if (isList(block)) return '\n' + formatList(block, depth + 1);
            return (blockIndex > 0 ? '\n\n' : '') + formatInline(block.content || []).trim();
        }).join('');
        return `${LIST_INDENT.repeat(depth)}${marker} ${body}`;
    }).join('\n');
}

/**
 * Converts a Tiptap JSON document to a LinkedIn-compatible plain text string.
 * @param {object} tiptapJson The Tiptap JSON document object.
 * @returns {string} The formatted LinkedIn post text.
 */
export function tiptapJsonToLinkedInText(tiptapJson: JSONContent | null): string {
    if (!tiptapJson || !tiptapJson.content) {
        return '';
    }

    // LinkedIn posts use double line breaks between paragraphs
    return tiptapJson.content
        .map(block => isList(block) ? formatList(block) : formatInline(block.content || []))
        .join('\n\n')
        // Clean up any trailing double newlines
        .replace(/(\n\n)+$/, '');
}
