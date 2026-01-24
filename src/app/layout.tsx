import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Escape Among Us - Educational Escape Room Game",
  description: "An exciting escape room game with Among Us characters! Solve puzzles, answer quizzes, and escape through 5 themed rooms. Don't get ejected!",
  keywords: ["escape room", "among us", "educational game", "quiz", "puzzle"],
  authors: [{ name: "Escape Among Us Team" }],
  openGraph: {
    title: "Escape Among Us",
    description: "Solve puzzles. Escape rooms. Don't get ejected!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-slate-900">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
