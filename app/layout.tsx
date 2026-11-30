import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Բաժանիր — Ճամփորդական ծախսերի հաշվարկ",
  description:
    "Պարզ գործիք ճանապարհորդական ծախսերը մասնակիցների միջև բաժանելու համար։",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hy">
      <body>{children}</body>
    </html>
  );
}
