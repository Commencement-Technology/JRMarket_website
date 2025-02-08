import { Facebook, Instagram, Search, Twitter } from "lucide-react";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import type React from "react";
import Logo from "./components/Logo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "JR Market - Premium Liquor Store",
  description: "Your one-stop shop for premium liquors and spirits",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body className="font-sans bg-cream-100 text-mahogany-950 flex flex-col min-h-screen">
        <header className="bg-mahogany-900 text-cream-100 p-4 shadow-lg">
          <nav className="container mx-auto">
            <div className="flex justify-between items-center">
              <Link
                href="/"
                className="text-cream-100 hover:text-gold-300 transition duration-300"
              >
                <Logo />
              </Link>
              <div className="hidden md:flex items-center space-x-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="pl-8 pr-4 py-2 rounded-full bg-mahogany-800 text-cream-100 focus:outline-none focus:ring-2 focus:ring-gold-400"
                  />
                  <Search
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 text-cream-300"
                    size={20}
                  />
                </div>
                <Link
                  href="/products/vodka"
                  className="hover:text-gold-300 transition duration-300"
                >
                  Vodka
                </Link>
                <Link
                  href="/products/rum"
                  className="hover:text-gold-300 transition duration-300"
                >
                  Rum
                </Link>
                <Link
                  href="/products/beer"
                  className="hover:text-gold-300 transition duration-300"
                >
                  Beer
                </Link>
                <Link
                  href="/products/tequila"
                  className="hover:text-gold-300 transition duration-300"
                >
                  Tequila
                </Link>
                <Link
                  href="/products/whisky"
                  className="hover:text-gold-300 transition duration-300"
                >
                  Whisky
                </Link>
                <Link
                  href="/products/wine"
                  className="hover:text-gold-300 transition duration-300"
                >
                  Wine
                </Link>
                <Link
                  href="/about"
                  className="hover:text-gold-300 transition duration-300"
                >
                  About
                </Link>
              </div>
              <button
                className="md:hidden bg-gold-600 hover:bg-gold-700 text-mahogany-950 p-2 rounded-md transition duration-300"
                aria-label="Open Menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              </button>
            </div>
          </nav>
        </header>
        <main className="flex-grow">{children}</main>
        <footer className="bg-mahogany-900 text-cream-100 py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <Logo className="mb-4" />
                <p className="text-sm text-cream-300">
                  Your one-stop shop for premium liquors and spirits.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold mb-4 text-gold-300">
                  Quick Links
                </h3>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/"
                      className="hover:text-gold-300 transition duration-300"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="hover:text-gold-300 transition duration-300"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/products"
                      className="hover:text-gold-300 transition duration-300"
                    >
                      Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="hover:text-gold-300 transition duration-300"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold mb-4 text-gold-300">
                  Contact Us
                </h3>
                <p className="text-sm text-cream-300">2230 Olive Street</p>
                <p className="text-sm text-cream-300">St.Louis, MO 63103</p>
                <p className="text-sm text-cream-300">Phone: (314) 621-3244</p>
                <p className="text-sm text-cream-300">
                  Email: jrahimi033@gmail.com
                </p>
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold mb-4 text-gold-300">
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream-300 hover:text-gold-300 transition duration-300"
                  >
                    <Facebook />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream-300 hover:text-gold-300 transition duration-300"
                  >
                    <Twitter />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream-300 hover:text-gold-300 transition duration-300"
                  >
                    <Instagram />
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-mahogany-800 text-center">
              <p className="text-cream-300">
                &copy; 2025 JR Market. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
