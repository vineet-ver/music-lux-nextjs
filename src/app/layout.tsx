import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elite Music Academy - Where Virtuosos Are Born | Exclusive Masterclasses",
  description: "Join the world's most exclusive music academy. Premium education in piano, guitar, vocals & more. Limited memberships available for discerning musicians seeking extraordinary excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#030303] text-[#F5F5F0]">
        <div className="fixed inset-0 bg-noise z-0 pointer-events-none"></div>
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
