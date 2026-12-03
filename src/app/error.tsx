"use client";

import { usePreferences } from "@/providers/PreferencesProvider";
export default function GlobalError({
  error,
  retry,
}: {
  error: Error
  retry: () => void
}) {
  const { t } = usePreferences();
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-background px-4 text-center text-foreground">
      <h2 className="text-2xl font-bold">{t("somethingWentWrong")}</h2>
      <p className="max-w-xl break-words text-sm text-muted-foreground">{error.message}</p>
      <button className="rounded-md bg-emerald-700 px-4 py-2 text-white transition-colors hover:bg-emerald-800" onClick={() => retry()}>{t("tryAgain")}</button>
    </main>
  )
}
