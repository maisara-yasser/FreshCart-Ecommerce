"use client";

import Link from "next/link";
import { MoveRight } from "lucide-react";
import { usePreferences } from "@/providers/PreferencesProvider";

export default function CategoriesHeading() {
  const { t } = usePreferences();

  return (
    <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="my-8 flex items-center gap-3">
        <div className="h-8 w-1.5 rounded-full bg-linear-to-b from-emerald-500 to-emerald-700" />
        <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 md:text-3xl">
          {t("shopByCategory")}
        </h2>
      </div>
      <Link
        className="flex cursor-pointer items-center self-end font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 sm:self-auto"
        href="/categories"
      >
        {t("viewAllCategories")}
        <MoveRight aria-hidden="true" className="ms-1.5 rtl:rotate-180" />
      </Link>
    </div>
  );
}
