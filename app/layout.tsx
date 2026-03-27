import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans"; 
import "./globals.css";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "BESCOM AI | Revenue Protection",
  description: "Smart analytics for BESCOM revenue protection and commercial loss detection.",
};

import { SectionProvider } from "@/components/section-context";
import { Header } from "@/components/header";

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
      <body className="h-screen overflow-hidden bg-background font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SectionProvider>
            <TooltipProvider delayDuration={0}>
              <SidebarProvider>
                <AppSidebar />
                <SidebarInset className="flex flex-col h-screen overflow-hidden">
                  <Header />
                  <main className="flex-1 overflow-y-auto p-6">
                    {children}
                  </main>
                </SidebarInset>
              </SidebarProvider>
            </TooltipProvider>
          </SectionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
