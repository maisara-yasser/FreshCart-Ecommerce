"use client";

import Image from "next/image";
import { CalendarDays, CircleAlert, CreditCard, PackageCheck, ShoppingBag } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { usePreferences } from "@/providers/PreferencesProvider";
import { getOrders } from "../apis/order.api";

type OrderProduct = {
    _id?: string;
    id?: string;
    title?: string;
    name?: string;
    imageCover?: string;
};

type OrderLine = {
    _id?: string;
    count?: number;
    price?: number;
    product?: OrderProduct | string;
};

type Order = {
    _id?: string;
    id?: string;
    createdAt?: string;
    totalOrderPrice?: number;
    totalPrice?: number;
    paymentMethodType?: string;
    isPaid?: boolean;
    isDelivered?: boolean;
    cartItems?: OrderLine[];
    products?: OrderLine[];
};

function extractOrders(value: unknown, depth = 0): Order[] {
    if (Array.isArray(value)) return value as Order[];
    if (!value || typeof value !== "object" || depth > 3) return [];

    const record = value as Record<string, unknown>;
    for (const key of ["orders", "data", "payload", "results"]) {
        if (key in record) {
            const result = extractOrders(record[key], depth + 1);
            if (result.length || Array.isArray(record[key])) return result;
        }
    }

    return [];
}

export default function OrderCom({ UID }: { UID: string }) {
    const { locale, t } = usePreferences();
    const isArabic = locale === "ar";
    const { data, isError, isLoading, refetch, isFetching } = useQuery<unknown, Error>({
        queryKey: ["orders", UID],
        queryFn: () => getOrders(UID),
        enabled: Boolean(UID),
    });

    const orders = extractOrders(data).sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
    });
    const formatPrice = (price: number) =>
        `${new Intl.NumberFormat(isArabic ? "ar-EG" : "en-EG", { maximumFractionDigits: 0 }).format(price)} ${isArabic ? "ج.م" : "EGP"}`;

    const formatDate = (date?: string) => {
        if (!date) return t("orderDateUnavailable");
        const parsedDate = new Date(date);
        if (Number.isNaN(parsedDate.getTime())) return t("orderDateUnavailable");
        return new Intl.DateTimeFormat(isArabic ? "ar-EG" : "en-EG", { dateStyle: "medium" }).format(parsedDate);
    };

    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <header className="mb-7">
                <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                    <span className="grid size-11 place-items-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                        <ShoppingBag aria-hidden="true" className="size-6" />
                    </span>
                    {t("orders")}
                </h1>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{t("ordersDescription")}</p>
            </header>

            {isLoading ? (
                <div aria-busy="true" className="space-y-4">
                    {Array.from({ length: 3 }, (_, index) => (
                        <div className="h-48 animate-pulse rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900" key={index} />
                    ))}
                    <span className="sr-only" role="status">{t("ordersLoading")}</span>
                </div>
            ) : isError ? (
                <section className="flex flex-col items-center rounded-2xl border border-red-200 bg-white px-6 py-10 text-center dark:border-red-900/70 dark:bg-zinc-900">
                    <CircleAlert aria-hidden="true" className="mb-3 size-9 text-red-500" />
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">{t("ordersLoadError")}</p>
                    <button className="mt-4 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600" onClick={() => void refetch()} type="button">
                        {t("tryAgain")}
                    </button>
                </section>
            ) : orders.length === 0 ? (
                <section className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
                    <span className="mb-4 grid size-14 place-items-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                        <PackageCheck aria-hidden="true" className="size-7" />
                    </span>
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{t("ordersEmptyTitle")}</h2>
                    <p className="mt-1 max-w-md text-sm text-zinc-600 dark:text-zinc-400">{t("ordersEmptyDescription")}</p>
                </section>
            ) : (
                <div className="space-y-4">
                    {orders.map((order, index) => {
                        const orderId = order._id ?? order.id ?? `${index + 1}`;
                        const lines = order.cartItems ?? order.products ?? [];
                        const paid = Boolean(order.isPaid);
                        const delivered = Boolean(order.isDelivered);
                        const total = Number(order.totalOrderPrice ?? order.totalPrice ?? 0);

                        return (
                            <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900" key={orderId}>
                                <div className="flex flex-col gap-4 border-b border-zinc-100 bg-zinc-50/80 px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                                        <div>
                                            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{t("orderNumber")}</p>
                                            <p className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100" dir="ltr">#{orderId.slice(-8)}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{t("orderDate")}</p>
                                            <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                                                <CalendarDays aria-hidden="true" className="size-3.5 text-zinc-400" />{formatDate(order.createdAt)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${paid ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300"}`}>
                                            {paid ? t("orderPaid") : t("orderUnpaid")}
                                        </span>
                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${delivered ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300"}`}>
                                            {delivered ? t("orderDelivered") : t("orderProcessing")}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid gap-5 p-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:p-6">
                                    <div className="space-y-3">
                                        <h2 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">{t("orderProducts")}</h2>
                                        {lines.length ? lines.map((line, lineIndex) => {
                                            const product = typeof line.product === "object" ? line.product : undefined;
                                            const title = product?.title ?? product?.name ?? t("cartItem");
                                            return (
                                                <div className="flex min-w-0 items-center gap-3" key={line._id ?? product?._id ?? lineIndex}>
                                                    <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
                                                        {product?.imageCover ? <Image alt={title} className="object-cover" fill sizes="48px" src={product.imageCover} /> : <div className="grid size-full place-items-center text-zinc-400"><ShoppingBag aria-hidden="true" className="size-5" /></div>}
                                                    </div>
                                                    <p className="min-w-0 flex-1 truncate text-sm font-medium text-zinc-800 dark:text-zinc-200">{title}</p>
                                                    <span className="shrink-0 text-xs text-zinc-500 dark:text-zinc-400">× {line.count ?? 1}</span>
                                                </div>
                                            );
                                        }) : <p className="text-sm text-zinc-500 dark:text-zinc-400">{t("orderProductInfoUnavailable")}</p>}
                                    </div>

                                    <div className="flex flex-row items-center justify-between gap-3 border-t border-zinc-100 pt-4 sm:flex-col sm:items-start sm:justify-center sm:border-s sm:border-t-0 sm:ps-5 sm:pt-0 dark:border-zinc-800">
                                        <div>
                                            <p className="text-xs text-zinc-500 dark:text-zinc-400">{t("orderPaymentMethod")}</p>
                                            <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium capitalize text-zinc-800 dark:text-zinc-200">
                                                <CreditCard aria-hidden="true" className="size-4 text-emerald-600 dark:text-emerald-400" />
                                                {order.paymentMethodType || t("orderPaymentUnavailable")}
                                            </p>
                                        </div>
                                        <div className="text-end sm:text-start">
                                            <p className="text-xs text-zinc-500 dark:text-zinc-400">{t("orderTotal")}</p>
                                            <p className="mt-1 text-lg font-bold text-emerald-700 dark:text-emerald-400">{formatPrice(total)}</p>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            {isFetching && !isLoading && <span className="sr-only" role="status">{t("ordersLoading")}</span>}
        </main>
    );
}
