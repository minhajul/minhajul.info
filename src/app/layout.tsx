import "./globals.css";

import {Geist, Geist_Mono} from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type {Metadata, Viewport} from "next";
import type {ReactNode} from "react";
import {profile} from "@/data/profile";
import {siteDescription, siteOpenGraph, siteTitle, siteTwitter, siteUrl} from "@/lib/metadata";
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
    // Fallbacks for pages without their own share text, such as the 404 page
    openGraph: {...siteOpenGraph, title: siteTitle, description: siteDescription},
    twitter: {...siteTwitter, title: siteTitle, description: siteDescription},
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
        <Header/>
        <main className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
            {children}
        </main>
        <Footer/>
        </body>
        </html>
    );
}
