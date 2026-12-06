
import type { Metadata } from "next";
import AppShellWrapper from "@/components/app-shell-wrapper";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Instagram AI Manager",
  description:
    "AI-powered Instagram customer conversation and automation platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <AppShellWrapper>{children}</AppShellWrapper>
      </body>
    </html>
  );
}
