import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lyudmila Zapevalova | Designer",
  description: "Portfolio of Lyudmila Zapevalova, an aspiring designer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
