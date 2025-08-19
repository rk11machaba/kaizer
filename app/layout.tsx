import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { KaizerChat } from "@/components/kaizer-chat";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Kaizer Chat - Professional AI Assistant",
  description: "Sophisticated AI-powered assistant with modern design, intelligent conversation engine, and professional integrations.",
  openGraph: {
    title: "Kaizer Chat - Professional AI Assistant",
    description: "Experience the next generation of AI assistance",
    images: ["/kaizer-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <KaizerChat />
      </body>
    </html>
  );
}
