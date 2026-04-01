import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";

export const metadata: Metadata = {
  title: "Axel-Auguste - Software Engineer",
  description: "Axel-Auguste is a software engineer specializing in web development, with expertise in React, Node.js, and cloud technologies. Passionate about building scalable and efficient applications.",
  icons: {
    icon: "/images/icon/software-engineer.png",
    shortcut: "/images/icon/software-engineer.png",
    apple: "/images/icon/software-engineer.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
