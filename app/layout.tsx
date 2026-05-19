import type {Metadata} from 'next';
import { Anton, Condiment } from "next/font/google";
import './globals.css';

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-grotesk"
});

const condiment = Condiment({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-condiment"
});

export const metadata: Metadata = {
  title: 'Orbis.Nft',
  description: 'An exploration of distance, form, and silence in space',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${anton.variable} ${condiment.variable}`}>
      <body className="bg-[#010828] text-cream min-h-screen font-mono" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
