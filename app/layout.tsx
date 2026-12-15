import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "RetroBid Web",
  description: "Browser APP for RetroBid",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", inter.variable)}
    >
      <body className="min-h-screen flex flex-col">
        <header className="bg-primary text-white px-6">
          <div className="max-w-[1240px] mx-auto py-[12px] flex items-center justify-between">
            <h1 className="text-2xl font-normal [text-shadow:3px_3px_5px_#26352f]">
              <Link href="/">RetroBid Web</Link>
            </h1>

            <nav className="flex items-center gap-4">
              <Link
                href="/login"
                className="text-sm font-medium hover:text-sidebar-ring"
              >
                Sign in
              </Link>

              <Link
                href="/register"
                className="text-sm font-medium hover:text-sidebar-ring"
              >
                Sign up
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 w-full">
          <div className="w-full max-w-[1240px] mx-auto py-8">{children}</div>
        </main>

        <footer className="bg-foreground text-white px-6">
          <div className="max-w-[1240px] w-full mx-auto py-3 text-left">
            2026
          </div>
        </footer>
      </body>
    </html>
  );
}
