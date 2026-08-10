import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Week 4 — Routing & Layout Drills",
  description: "Next.js App Router routing and layout practice",
};

/**
 * Root Layout — wraps every page in the app.
 *
 * P3: This renders <Header /> plus {children}. Child pages fill {children}
 * without causing the Header to re-mount. The Header stays persistent
 * across all navigations because it lives here in the root layout.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
