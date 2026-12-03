"use client";

import { usePreferences } from "@/providers/PreferencesProvider";
import type { MessageKey } from "@/lib/preferences";

export default function LocalizedPlaceholder({ title, description }: { title: MessageKey; description: MessageKey }) {
  const { t } = usePreferences();

  return (
    <main className="container max-w-7xl min-h-[60vh] py-10 sm:py-16">
      <section className="mx-auto max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{t("routeMarket")}</p>
        <h1 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-zinc-100">{t(title)}</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-300">{t(description)}</p>
      </section>
    </main>
  );
}
