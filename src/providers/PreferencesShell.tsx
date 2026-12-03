import { cookies } from "next/headers";
import { Suspense } from "react";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar/Navbar";
import Breadcrumbs, { BreadcrumbsFallback } from "@/components/layout/Breadcrumbs";
import { SiteFooter } from "@/components/common/site-footer";
import { LOCALE_COOKIE, THEME_COOKIE, type Locale, type Theme } from "@/lib/preferences";
import { PreferencesProvider } from "./PreferencesProvider";

export default async function PreferencesShell({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const initialLocale: Locale = cookieStore.get(LOCALE_COOKIE)?.value === "ar" ? "ar" : "en";
  const initialTheme: Theme = cookieStore.get(THEME_COOKIE)?.value === "dark" ? "dark" : "light";

  return (
    <PreferencesProvider initialLocale={initialLocale} initialTheme={initialTheme}>
      <div className="flex min-h-screen flex-col">
        <Suspense fallback={<div className="h-16" />}>
          <Navbar />
        </Suspense>
        <Suspense fallback={<BreadcrumbsFallback />}>
          <Breadcrumbs />
        </Suspense>
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </div>
    </PreferencesProvider>
  );
}
