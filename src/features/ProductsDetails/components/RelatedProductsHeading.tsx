"use client";

import { usePreferences } from "@/providers/PreferencesProvider";

export default function RelatedProductsHeading() {
  const { t } = usePreferences();
  return <h2 className="mb-4 border-s-4 border-emerald-600 ps-3 text-xl font-bold text-zinc-900 dark:text-zinc-100">{t("youMayAlsoLike")}</h2>;
}
