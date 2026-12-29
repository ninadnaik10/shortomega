import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
});

function getMetadataBase() {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    try {
        if (baseUrl) return new URL(baseUrl);
    } catch {
        console.warn('Invalid NEXT_PUBLIC_BASE_URL, using the default URL');
    }
    return new URL('https://shortomega.ninadnaik.xyz');
}

export const metadata: Metadata = {
    title: 'Shortomega',
    description: 'Simple URL shortener',
    metadataBase: getMetadataBase(),
    openGraph: {
        title: 'Shortomega',
        description: 'Simple URL shortener',
        images: [
            {
                url: '/screenshots/metadata-image.png',
                width: 1200,
                height: 630,
                alt: 'Shortomega',
            },
        ],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable}`}>{children}</body>
        </html>
    );
}
