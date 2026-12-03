"use client";

import { usePreferences } from "@/providers/PreferencesProvider";

export default function EmptyProducts() {
  const { t } = usePreferences();

  return (
    <p className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
      {t("noProducts")}
    </p>
  );
}
