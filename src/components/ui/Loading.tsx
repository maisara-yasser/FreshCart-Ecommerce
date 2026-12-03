'use client';

import { ShoppingBag } from 'lucide-react'
import { usePreferences } from '@/providers/PreferencesProvider'


export default function Loading() {
  const { t } = usePreferences();
  return (
    <div>
      <main
        aria-live="polite"
        className="relative isolate flex min-h-[70vh] flex-col items-center justify-center overflow-hidden bg-white px-4 py-16 text-center dark:bg-zinc-950"
        role="status"
      >
        <div aria-hidden="true" className="absolute -top-24 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full bg-emerald-100/60 blur-3xl" />

        <div className="relative flex size-24 items-center justify-center rounded-full bg-emerald-50">
          <span className="absolute inset-0 rounded-full border-2 border-emerald-100" />
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#059669] motion-safe:animate-spin" />
          <ShoppingBag aria-hidden="true" className="size-9 text-[#059669]" strokeWidth={1.6} />
        </div>

        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.24em] text-[#059669]">{t("routeMarket")}</p>
        <h1 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">{t("justAMoment")}</h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{t("loadingDescription")}</p>

        <div aria-hidden="true" className="mt-7 h-1.5 w-44 overflow-hidden rounded-full bg-emerald-100">
          <div className="h-full w-1/2 rounded-full bg-[#059669] motion-safe:animate-pulse" />
        </div>
      </main>
    </div>
  )
}
