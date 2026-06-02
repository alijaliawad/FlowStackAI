import type { Metadata } from "next";
// Geist comes from Vercel's official `geist` package (self-hosted, works on
// Next 14.x). next/font/google's "Geist" entry is only reliable on Next 15+.
import { GeistSans } from "geist/font/sans";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

// Body font per the design-system spec.
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flowstackai.me"),
  title: "FlowStack AI | Technical Authority in Automation",
  description:
    "FlowStack AI — technical authority in the age of generative automation. Tutorials, tool comparisons, and automation blueprints for engineers building with LLMs, agents, and MCP.",
  openGraph: {
    title: "FlowStack AI | Technical Authority in Automation",
    description:
      "Technical authority in the age of generative automation. Tutorials, tool comparisons, and automation blueprints for engineers.",
    url: "https://flowstackai.me",
    siteName: "FlowStack AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FlowStack AI | Technical Authority in Automation",
    description: "Technical authority in the age of generative automation.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // `light` is the default theme class from the spec; darkMode is class-based.
    <html lang="en" className={`light ${GeistSans.variable} ${hanken.variable}`}>
      <head>
        {/* Material Symbols icon font, loaded via stylesheet exactly as the spec does. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="bg-background text-on-background font-body-md min-h-screen">
        {children}
      </body>
    </html>
  );
}
