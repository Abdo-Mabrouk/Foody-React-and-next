import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/compunents/Navbar/Navbar";
import Footer from "@/compunents/Footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Foody",
  description: "Discover a wide variety of delicious recipes with step-by-step instructions and fresh ingredients. From quick meals to gourmet dishes, find your next favorite recipe today.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
