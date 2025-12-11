// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Welcome to my personal website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        {/* Navigation Bar */}
        <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="font-bold text-xl text-blue-600">MyPortfolio</div>
              <div className="hidden sm:flex space-x-8">
                <Link href="/" className="hover:text-blue-600 transition">Home</Link>
                <Link href="/about" className="hover:text-blue-600 transition">About</Link>
                <Link href="/education" className="hover:text-blue-600 transition">Education</Link>
                <Link href="/favorites" className="hover:text-blue-600 transition">Favorites</Link>
                <Link href="/contact" className="hover:text-blue-600 transition">Contact</Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 min-h-screen">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-6 text-center">
          <p>&copy; {new Date().getFullYear()} Faith . All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}