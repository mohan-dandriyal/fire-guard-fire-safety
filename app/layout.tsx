import type { Metadata } from "next";
import { BrandData } from "@/types/template.type";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata: Metadata = BrandData.metadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
