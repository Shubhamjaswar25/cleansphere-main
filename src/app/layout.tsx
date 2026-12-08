import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer, { WhatsAppFloat } from "@/components/Footer";
import { BookingProvider } from "@/components/Booking";

export const metadata: Metadata = {
  title: "CleanSphere Innovations — AI, Automation, Computer Vision & Digital Engineering",
  description: "CleanSphere Innovations Pvt. Ltd. builds AI, automation, computer vision and custom software that solve defined operational problems. Hardware-free CCTV AI, chatbots, Document AI, RAG assistants & custom apps. Greater Noida, India.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#f8fafc] text-slate-900 antialiased">
        <BookingProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </BookingProvider>
      </body>
    </html>
  );
}
