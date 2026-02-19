import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getToken } from "@/lib/auth-server";
import { ConvexClientProvider } from "@/providers/convex";
import "./globals.css";
import ToastProvider from "@/providers/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Better Auth with Convex",
  description: "A template for building a better auth experience with Convex",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const token = await getToken();
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ConvexClientProvider initialToken={token}>
          {children}
          <ToastProvider />
        </ConvexClientProvider>
      </body>
    </html>
  );
}
