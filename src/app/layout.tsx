import "./globals.css";

import {Geist, Geist_Mono} from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type {Metadata, Viewport} from "next";
import type {ReactNode} from "react";
import {profile} from "@/data/profile";
import {siteDescription, siteOpenGraph, siteTitle, siteTwitter, siteUrl} from "@/lib/metadata";
import {buttonPrimary} from "@/lib/styles";
import {colors} from "@/lib/theme";

const geistSans = Geist({
    subsets: ["latin"],
    variable: "--font-geist-sans",
    display: "swap",
});

const geistMono = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-geist-mono",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: siteTitle,
        template: `%s | ${profile.name}`,
    },
    description: siteDescription,
    openGraph: siteOpenGraph,
    twitter: siteTwitter,
};

// Mobile browsers tint their toolbar with this, so it blends into the dark page
export const viewport: Viewport = {
    themeColor: colors.background,
};

type RootLayoutProps = {
    children: ReactNode;
};

export default function RootLayout({children}: RootLayoutProps) {
    return (
        <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
        <body className="flex min-h-dvh flex-col font-sans antialiased">
        {/* Off-screen until focused: lets keyboard users jump past the menu */}
        <a href="#content" className={`fixed left-4 top-3 z-60 -translate-y-20 focus:translate-y-0 ${buttonPrimary}`}>
            Skip to content
        </a>
        <Header/>
        {/* Focusable so the skip link moves focus here, and offset so the sticky header doesn't cover it */}
        <main id="content" tabIndex={-1} className="mx-auto w-full max-w-6xl scroll-mt-16 px-6 py-12 outline-none lg:px-8 lg:py-16">
            {children}
        </main>
        <Footer/>
        </body>
        </html>
    );
}
