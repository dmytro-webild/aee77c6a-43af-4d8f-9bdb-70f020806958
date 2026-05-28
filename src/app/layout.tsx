import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'Cricket Hub | Live Scores, Analysis & Community',
  description: 'Your ultimate destination for live cricket scores, in-depth analysis, fantasy leagues, and a vibrant fan community. Stay updated on every match, every moment.',
  keywords: ["cricket, live scores, match updates, player stats, team info, fantasy cricket, cricket news, analysis, fan community, sports"],
  openGraph: {
    "title": "Cricket Hub | Live Scores, Analysis & Community",
    "description": "Your ultimate destination for live cricket scores, in-depth analysis, fantasy leagues, and a vibrant fan community.",
    "url": "https://www.crickethub.com",
    "siteName": "Cricket Hub",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/monochrome-soccer-fans-cheering_23-2151530192.jpg",
        "alt": "Cricket match in action"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Cricket Hub | Live Scores, Analysis & Community",
    "description": "Your ultimate destination for live cricket scores, in-depth analysis, fantasy leagues, and a vibrant fan community.",
    "images": [
      "http://img.b2bpic.net/free-photo/monochrome-soccer-fans-cheering_23-2151530192.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
