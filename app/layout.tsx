import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const pressStart2P = Press_Start_2P({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-pixel",
});

export const metadata: Metadata = {
    title: "Bob.The.Buildas",
    description: "A pixel-themed portfolio of fun projects by Bob.The.Buildas",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${pressStart2P.className} antialiased pixel-grid-bg`}>
                <main className="min-h-screen">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
