import type { Metadata } from "next";
import { Geist, Geist_Mono, Oxanium, Roboto } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import PreferencesShell from "@/providers/PreferencesShell";
import { Toaster } from "react-hot-toast";
import AuthSessionProvider from "@/providers/AuthSessionProvider";
import TanProviders from "@/providers/TanProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oxanium = Oxanium({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-oxanium",
  display: "swap",
});

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Route Market",
  description: "A thoughtful collection from brands we believe in.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${oxanium.variable} ${roboto.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased font-sans`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{try{const read=(name)=>document.cookie.split('; ').find((item)=>item.startsWith(name+'='))?.split('=')[1];const locale=read('route-market-locale');const theme=read('route-market-theme');if(locale==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl'}if(theme==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark'}}catch{}})();`,
          }}
        />
      </head>
      <body className="min-h-full">
        <TanProviders>
          <Suspense fallback={<div aria-hidden="true" className="min-h-screen bg-background" />}>
            <AuthSessionProvider>
              <PreferencesShell>{children}</PreferencesShell>
            </AuthSessionProvider>
          </Suspense>
          <Toaster position="top-center" />
        </TanProviders>
      </body>
    </html>
  );
}
