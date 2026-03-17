import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joanne Hippolyte Portfolio",
  description: "Executive design leadership portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
