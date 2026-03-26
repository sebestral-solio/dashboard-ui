import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans"; 
import "./globals.css";
import { Sidebar } from "@/components/sidebar";

export const metadata: Metadata = {
  title: "BESCOM AI | Revenue Protection",
  description: "Smart analytics for BESCOM revenue protection and commercial loss detection.",
};

import { ThemeProvider } from "@/components/theme-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.className} antialiased selection:bg-blue-500/30`}
    >
      <body className="flex h-screen overflow-hidden bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
