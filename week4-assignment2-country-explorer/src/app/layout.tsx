/**
 * Root layout — Server Component.
 *
 * Renders the <Header /> on every route.  Because this is the root
 * layout, it wraps all pages.  The header stays mounted across
 * navigations — only {children} swaps when the route changes.
 */

import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Country Explorer — Week 4 Assignment 2",
  description:
    "Next.js App Router country explorer with server-rendered list, dynamic detail pages, and client-side search.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
