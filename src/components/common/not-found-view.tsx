"use client";

import Link from "next/link";
import { ArrowRight, SearchX, ShoppingBag } from "lucide-react";
import { usePreferences } from "@/providers/PreferencesProvider";

export function NotFoundView() {
  const { t } = usePreferences();
  return (
    <main className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#f8faf9] px-4 py-16 dark:bg-zinc-950 sm:px-6">
      <div aria-hidden="true" className="absolute -right-24 -top-28 -z-10 size-80 rounded-full bg-emerald-100/70 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-32 -left-20 -z-10 size-80 rounded-full bg-emerald-50 blur-3xl" />

      <section className="w-full max-w-2xl text-center">
        <div className="relative mx-auto mb-8 flex size-28 items-center justify-center rounded-full border border-emerald-100 bg-white shadow-[0_20px_60px_-30px_rgba(5,150,105,0.35)] dark:border-emerald-900 dark:bg-zinc-900 sm:size-32">
          <ShoppingBag aria-hidden="true" className="size-12 text-[#059669] sm:size-14" strokeWidth={1.4} />
          <span className="absolute -right-1 top-1 flex size-10 items-center justify-center rounded-full border-4 border-[#f8faf9] bg-zinc-900 text-white dark:border-zinc-950">
            <SearchX aria-hidden="true" className="size-5" strokeWidth={1.8} />
          </span>
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#059669]">
          {t("pageNotFoundEyebrow")}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-6xl">
          {t("pageNotFoundTitle")}
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:text-lg">
          {t("pageNotFoundDescription")}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#059669] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] sm:w-auto"
            href="/shop"
          >
            {t("browseShop")}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </Link>
          <Link
            className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:w-auto"
            href="/"
          >
            {t("backHome")}
          </Link>
        </div>
      </section>
    </main>
  );
}
