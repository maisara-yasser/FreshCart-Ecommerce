"use client";

import { usePreferences } from "@/providers/PreferencesProvider";

export function ShopIntro() {
  const { t } = usePreferences();

  return (
    <div className="mb-9">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#059669]">{t("routeMarket")}</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
        {t("shopAllProducts")}
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-300 sm:text-base">
        {t("shopDescription")}
      </p>
    </div>
  );
}

export function ProductsFallback() {
  const { t } = usePreferences();

  return (
    <div aria-label={t("loadingProducts")} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }, (_, index) => (
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900" key={index}>
          <div className="aspect-[4/3] animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800" />
          <div className="mt-5 h-3 w-1/3 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="mt-4 h-5 w-4/5 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="mt-3 h-4 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="mt-6 h-6 w-1/2 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
        </div>
      ))}
    </div>
  );
}
