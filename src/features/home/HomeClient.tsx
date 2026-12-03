"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight, Boxes, Tags } from "lucide-react";
import { usePreferences } from "@/providers/PreferencesProvider";
import Slider from "@/features/home/components/SliderCom";
import Features from "@/features/home/components/Features";

export default function HomeClient() {
    const { locale, t } = usePreferences();
    const Arrow = locale === "ar" ? ArrowUpLeft : ArrowUpRight;

    return (
        <>

            {/* <main className="mx-auto min-h-[calc(100vh-8rem)] w-full container max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 "> */}
            <section
                aria-label={t("shop")}
                className="mt-6 grid gap-4 sm:grid-cols-2"
            >
                <Link
                    className="group flex min-h-28 items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/30 sm:p-6"
                    href="/categories"
                >
                    <span className="flex items-center gap-4">
                        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                            <Boxes aria-hidden="true" className="size-6" />
                        </span>
                        <span className="text-base font-semibold text-zinc-900 dark:text-zinc-100 sm:text-lg">
                            {t("shopByCategory")}
                        </span>
                    </span>
                    <Arrow
                        aria-hidden="true"
                        className="size-5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:rotate-180"
                    />
                </Link>
                <Link
                    className="group flex min-h-28 items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/30 sm:p-6"
                    href="/brands"
                >
                    <span className="flex items-center gap-4">
                        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                            <Tags aria-hidden="true" className="size-6" />
                        </span>
                        <span className="text-base font-semibold text-zinc-900 dark:text-zinc-100 sm:text-lg">
                            {t("browseBrands")}
                        </span>
                    </span>
                    <Arrow
                        aria-hidden="true"
                        className="size-5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:rotate-180"
                    />
                </Link>
            </section>
            {/* </main> */}
        </>
    );
}
