import { Inter, Schibsted_Grotesk } from 'next/font/google';

export const inter = Inter({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-inter',
    display: 'swap',
});
// Headings on the home page: a newsroom grotesk, for a product that writes the daily brief.
export const display = Schibsted_Grotesk({
    subsets: ['latin'],
    weight: ['500', '600', '700'],
    variable: '--font-display',
    display: 'swap',
});
