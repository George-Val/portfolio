import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin", "greek"] });

export const metadata: Metadata = {
  title: "Protoporos",
  description: "Portfolio με το περιεχόμενο που έχω σχεδιάσει και φτιάξει.",
};

const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem("theme");
    var systemLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    if (saved === "light" || (saved !== "dark" && systemLight)) {
      document.documentElement.classList.add("light");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${inter.className} antialiased flex min-h-screen flex-col`}
      >
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}