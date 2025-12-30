import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.scss';

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    variable: '--font-display',
    weight: ['300', '400', '500', '600', '700'],
    display: 'swap',
});

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-body',
    weight: ['400', '500', '600', '700'],
    display: 'swap',
});

export const metadata: Metadata = {
    title: '3D Artist Portfolio | Premium 3D Models & Art',
    description: '3D Artist specializing in immersive Blender & Unreal Engine environments. Creating digital realities that defy physics. View my portfolio of characters, environments, and animations.',
    keywords: ['3D artist', 'Blender', 'Unreal Engine', 'portfolio', '3D models', 'characters', 'environments', 'animations'],
    authors: [{ name: 'Your Name' }],
    creator: 'Your Name',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://yourportfolio.com',
        title: '3D Artist Portfolio | Premium 3D Models & Art',
        description: '3D Artist specializing in immersive Blender & Unreal Engine environments',
        siteName: '3D Artist Portfolio',
    },
    twitter: {
        card: 'summary_large_image',
        title: '3D Artist Portfolio',
        description: '3D Artist specializing in immersive Blender & Unreal Engine environments',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
            <head>
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body>
                <div className="animated-bg"></div>
                {children}
            </body>
        </html>
    );
}
