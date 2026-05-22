import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Pitch Experiences",
  description: "The Home of World Class Experiences",
};

import { BookingProvider } from "@/context/BookingContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <BookingProvider>
          <Navbar />
          <div className="layout-wrapper">
            {children}
          </div>
        </BookingProvider>
      </body>
    </html>
  );
}
