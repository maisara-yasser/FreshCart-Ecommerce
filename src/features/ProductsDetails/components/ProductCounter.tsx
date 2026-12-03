'use client';

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { usePreferences } from "@/providers/PreferencesProvider";


export default function ProductCounter({ unitPrice, availableQuantity }: { unitPrice: number, availableQuantity: number }) {
    const { locale, t } = usePreferences();
    const minQuantity = availableQuantity > 0 ? 1 : 0;
    const [quantity, setQuantity] = useState(minQuantity);
    const formattedTotal = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
        style: "currency",
        currency: "EGP",
        maximumFractionDigits: 0,
    }).format(quantity * unitPrice);
    function increase() {
        setQuantity((current) => Math.min(current + 1, availableQuantity));
    }
    function decrease() {
        setQuantity((current) => Math.max(current - 1, minQuantity));
    }
    return (
        <div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
                <div>
                    <p className="mb-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">{t("quantity")}</p>
                    <div className="inline-flex h-10 items-center rounded-lg border border-zinc-200 dark:border-zinc-700">
                        <button
                            onClick={decrease}
                            disabled={quantity <= minQuantity}
                            aria-label={locale === "ar" ? "تقليل الكمية" : "Decrease quantity"} className="grid size-9 place-items-center cursor-pointer text-zinc-500 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-300" type="button">
                            <Minus className="size-4" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold text-zinc-800 dark:text-zinc-100">{quantity.toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}</span>
                        <button
                            onClick={increase}
                            disabled={availableQuantity === 0 || quantity >= availableQuantity}
                            aria-label={locale === "ar" ? "زيادة الكمية" : "Increase quantity"} className="grid size-9 place-items-center cursor-pointer text-zinc-500 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-300" type="button">
                            <Plus className="size-4" />
                        </button>
                    </div>
                </div>
                <span className="mt-5 text-xs text-zinc-500 dark:text-zinc-400">{t("available", { count: availableQuantity.toLocaleString(locale === "ar" ? "ar-EG" : "en-US") })}</span>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-lg bg-zinc-50 px-4 py-3 text-sm dark:bg-zinc-800">
                <span className="text-zinc-600 dark:text-zinc-300">{t("totalPrice")}</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400">{formattedTotal}</span>
            </div>
        </div>
    )
}
