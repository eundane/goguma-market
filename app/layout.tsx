import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "고구마마켓",
  description: "고구마마켓",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 sm:h-20">
              {/* 로고 */}
              <Link
                href="/"
                className="text-xl sm:text-2xl font-semibold text-black dark:text-white hover:opacity-80 transition-opacity"
              >
                🍠 고구마마켓
              </Link>

              {/* 로그인/회원가입 버튼 */}
              <div className="flex items-center gap-2 sm:gap-4">
                <Link
                  href="/login"
                  className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                >
                  로그인
                </Link>
                <Link
                  href="/signup"
                  className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base bg-black dark:bg-white text-white dark:text-black rounded-md hover:opacity-90 transition-opacity"
                >
                  회원가입
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full">
          {children}
        </main>

        <footer className="w-full border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-black py-6 sm:py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm sm:text-base text-gray-600 dark:text-gray-400">
              © 2025 Eundane. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
