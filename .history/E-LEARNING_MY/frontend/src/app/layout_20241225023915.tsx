/* eslint-disable @typescript-eslint/no-unused-vars */
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import React, { ReactNode } from 'react';


const inter = Inter ({subsets: ["latin"] });

export const metadata = {
  title: " Next App",
  description: "Next.js starter app",
};

export default function RootLayout({children}){ 
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="container"> 
        <Navbar />
        {children}
        <Footer />
        </div>
      </body>
    </html>
  );
}

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) { 
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

