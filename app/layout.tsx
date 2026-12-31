import type { Metadata } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";

const description =
  "Ankit Rokka is a full stack software engineer from Kathmandu, Nepal, working with Next.js, React, NestJS, PostgreSQL and MongoDB.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ankitrokka.com.np"),
  title: "Ankit Rokka, full stack software engineer",
  description,
  openGraph: { title: "Ankit Rokka, full stack software engineer", description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
