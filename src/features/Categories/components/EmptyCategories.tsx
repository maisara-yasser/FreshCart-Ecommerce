"use client";

import { Shapes } from "lucide-react";
import { usePreferences } from "@/providers/PreferencesProvider";

export default function EmptyCategories() {
  const { t } = usePreferences();

  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center dark:border-zinc-700 dark:bg-zinc-900">
      <span className="mb-4 grid size-14 place-items-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
        <Shapes aria-hidden="true" className="size-7" />
      </span>
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {t("noCategories")}
      </h3>
      <p className="mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
        {t("noCategoriesDescription")}
      </p>
    </div>
  );
}
