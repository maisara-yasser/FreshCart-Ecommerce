"use client";

import { useState } from "react";
import { Check, RotateCcw, ShieldCheck, Star, Truck } from "lucide-react";
import { usePreferences } from "@/providers/PreferencesProvider";

type TabId = "details" | "reviews" | "shipping";

type ProductInfoTabsProps = {
    description: string;
    ratingsAverage: number;
    ratingsQuantity: number;
    categoryName: string;
    subcategoryName: string;
    brandName: string;
    sold: number;
};

const tabs: { id: TabId; label: string }[] = [
    { id: "details", label: "Product Details" },
    { id: "reviews", label: "Reviews" },
    { id: "shipping", label: "Shipping & Returns" },
];

export default function ProductInfoTabs({
    description,
    ratingsAverage,
    ratingsQuantity,
    categoryName,
    subcategoryName,
    brandName,
    sold,
}: ProductInfoTabsProps) {
    const [activeTab, setActiveTab] = useState<TabId>("details");
    const { locale, t } = usePreferences();
    const formattedRating = ratingsAverage.toLocaleString(locale === "ar" ? "ar-EG" : "en-US", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    });

    return (
        <section className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div aria-label={t("productInformation")} className="flex overflow-x-auto border-b border-zinc-200 dark:border-zinc-800" role="tablist">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;

                    return (
                        <button
                            aria-controls="product-tabpanel"
                            aria-selected={isActive}
                            className={`shrink-0 border-b-2 px-4 py-3 text-sm transition-colors sm:px-6 ${isActive
                                    ? "border-emerald-600 font-semibold text-emerald-700 dark:text-emerald-400"
                                    : "border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100"
                                }`}
                            id={`product-tab-${tab.id}`}
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            role="tab"
                            type="button"
                        >
                            {t(tab.id === "details" ? "productDetails" : tab.id === "reviews" ? "reviews" : "shippingReturns")}{tab.id === "reviews" ? ` (${ratingsQuantity})` : ""}
                        </button>
                    );
                })}
            </div>

            <div
                aria-labelledby={`product-tab-${activeTab}`}
                className="p-4 sm:p-5"
                id="product-tabpanel"
                role="tabpanel"
                tabIndex={0}
            >
                {activeTab === "details" && (
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{t("aboutProduct")}</h2>
                            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{description}</p>
                        </div>
                        <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800">
                            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{t("productInformation")}</h2>
                            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                                <dt className="text-zinc-500 dark:text-zinc-400">{t("category")}</dt>
                                <dd className="text-end font-medium text-zinc-700 dark:text-zinc-200">{categoryName}</dd>
                                <dt className="text-zinc-500 dark:text-zinc-400">{t("subcategory")}</dt>
                                <dd className="text-end font-medium text-zinc-700 dark:text-zinc-200">{subcategoryName}</dd>
                                <dt className="text-zinc-500 dark:text-zinc-400">{t("brand")}</dt>
                                <dd className="text-end font-medium text-zinc-700 dark:text-zinc-200">{brandName}</dd>
                                <dt className="text-zinc-500 dark:text-zinc-400">{t("itemsSold")}</dt>
                                <dd className="text-end font-medium text-zinc-700 dark:text-zinc-200">{sold.toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}</dd>
                            </dl>
                            <div className="mt-4 flex items-center gap-2 border-t border-zinc-200 pt-3 text-xs text-emerald-700 dark:border-zinc-700 dark:text-emerald-400">
                                <Check aria-hidden="true" className="size-4" /> {t("detailsProvidedByBrand")}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "reviews" && (
                    <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-center">
                        <div className="rounded-xl bg-zinc-50 px-8 py-5 text-center dark:bg-zinc-800">
                            <p className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">{formattedRating}</p>
                            <div aria-hidden="true" className="mt-2 flex justify-center">
                                {Array.from({ length: 5 }, (_, index) => (
                                    <Star
                                        className={`size-4 ${index < Math.round(ratingsAverage) ? "fill-amber-400 text-amber-400" : "text-zinc-300"}`}
                                        key={index}
                                    />
                                ))}
                            </div>
                        </div>
                        <div>
                            <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">{t("customerReviews")}</h2>
                            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                                {t("basedOnRatings", { count: ratingsQuantity, unit: t(ratingsQuantity === 1 ? "rating" : "ratings") })}
                            </p>
                            <p className="mt-2 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                                {t("individualReviewsUnavailable")}
                            </p>
                        </div>
                    </div>
                )}

                {activeTab === "shipping" && (
                    <div className="grid gap-3 sm:grid-cols-3">
                        <div className="flex gap-3 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800">
                            <Truck aria-hidden="true" className="size-5 shrink-0 text-emerald-600" />
                            <div>
                                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t("freeDelivery")}</h2>
                                <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300">{t("ordersOver50")}</p>
                            </div>
                        </div>
                        <div className="flex gap-3 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800">
                            <RotateCcw aria-hidden="true" className="size-5 shrink-0 text-emerald-600" />
                            <div>
                                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t("daysReturn")}</h2>
                                <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300">{t("easyReturn")}</p>
                            </div>
                        </div>
                        <div className="flex gap-3 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800">
                            <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-emerald-600" />
                            <div>
                                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t("securePayment")}</h2>
                                <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300">{t("protectedCheckout")}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
