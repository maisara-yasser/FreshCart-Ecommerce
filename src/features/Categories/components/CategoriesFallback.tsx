"use client";

import { usePreferences } from "@/providers/PreferencesProvider";

export default function CategoriesFallback() {
  const { t } = usePreferences();

  return (
    <section aria-label={t("loadingCategories")} aria-busy="true" className="py-10">
      <span className="sr-only" role="status">{t("loadingCategories")}</span>
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1.5 rounded-full bg-emerald-200 dark:bg-emerald-900" />
          <div className="h-7 w-44 animate-pulse rounded-md bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800" />
        </div>
        <div className="hidden h-5 w-32 animate-pulse rounded-md bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800 sm:block" />
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            key={index}
          >
            <div className="aspect-square animate-pulse rounded-xl bg-zinc-100 motion-reduce:animate-none dark:bg-zinc-800" />
            <div className="mx-auto mt-4 h-4 w-3/4 animate-pulse rounded bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-700" />
          </div>
        ))}
      </div>
    </section>
  );
}
