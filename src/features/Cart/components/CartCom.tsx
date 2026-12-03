"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    Check,
    CircleAlert,
    LockKeyhole,
    Minus,
    Plus,
    RotateCcw,
    ShieldCheck,
    ShoppingBag,
    ShoppingCart,
    Tag,
    Trash2,
    Truck,
} from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePreferences } from "@/providers/PreferencesProvider";
import { UpdateCountCart } from "../actions/update-cart.actions";
import toast from "react-hot-toast";
import { Button } from "@base-ui/react/button";
import type { CartRes, UpdateCartVars } from "@/interfaces/cart/cart.interface";
import { deleteFromCart } from "../actions/delete-cart.actions";
import { clearCart } from "../actions/clear-cart.actions";
import { Spinner } from "@/components/ui/spinner"
import { useState } from "react";


type CartContext = {
    previousCart?: CartRes;
};


export default function CartCom() {
    const { locale, t } = usePreferences();
    const isArabic = locale === "ar";
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const { data, error, isLoading, refetch, isFetching } = useQuery<CartRes>({
        queryKey: ["cart"],
        queryFn: async () => {
            const response = await fetch("/api/cart");
            const result = await response.json();

            if (!response.ok || result.status === 401 || !result.payload?.data) {
                throw new Error(result.message ?? t("cartLoadErrorDescription"));
            }

            return result as CartRes;
        },
    });
    
    const cartId = data?.payload.cartId;

    const queryClient = useQueryClient();
    const { mutate } = useMutation<CartRes, Error, UpdateCartVars, CartContext>({
        mutationKey: ["updateCart"],
        networkMode: "always",
        mutationFn: UpdateCountCart,
        onMutate: async ({ productId, count }) => {
            await queryClient.cancelQueries({ queryKey: ["cart"] });
            const previousCart = queryClient.getQueryData<CartRes>(["cart"]);

            queryClient.setQueryData<CartRes>(["cart"], (old) => {
                if (!old) return old;

                const products = old.payload.data.products.map((item) =>
                    item.product._id === productId ? { ...item, count } : item
                );
                const totalCartPrice = products.reduce(
                    (sum, item) => sum + item.price * item.count,
                    0
                );
                return {
                    ...old,
                    payload: {
                        ...old.payload,
                        data: { ...old.payload.data, products, totalCartPrice },
                    },
                };
            });
            return { previousCart };
        },
        onSettled: () => {
            if (queryClient.isMutating({ mutationKey: ["updateCart"] }) === 1) {
                queryClient.invalidateQueries({ queryKey: ["cart"] });
            }
        },
        onError: (error, _vars, context) => {
            if (context?.previousCart) {
                queryClient.setQueryData(["cart"], context.previousCart);
            }
            toast.error(error.message);
        },
    })

    const { mutate: deleteMutate, isPending } = useMutation({
        mutationFn: deleteFromCart,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
        onError: (error) => {
            toast.error(error?.message)
        }
    })
    const { mutate: clearMutate } = useMutation({
        mutationFn: clearCart,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
        onError: (error) => {
            toast.error(error?.message)
        }
    })

    function increase(productId: string, count: number) {
        mutate({ productId, count: count + 1 })
    }
    function decrease(productId: string, count: number) {
        mutate({ productId, count: count - 1 })
    }
    function DeleteItem(productId: string) {
        deleteMutate(productId);
        setSelectedId(productId);
    }
    const products = data?.payload.data.products ?? [];
    const itemCount = products.reduce((sum, item) => sum + item.count, 0);
    const subtotal = data?.payload.data.totalCartPrice ?? 0;
    const formatPrice = (price: number) =>
        `${new Intl.NumberFormat(isArabic ? "ar-EG" : "en-EG", { maximumFractionDigits: 0 }).format(price)} ${isArabic ? "ج.م" : "EGP"}`;

    if (isLoading) {
        return (
            <main aria-busy="true" className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-7 h-4 w-40 animate-pulse rounded bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800" />
                <div className="mb-8 h-10 w-56 animate-pulse rounded-lg bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800" />
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
                    <div className="space-y-4">
                        {Array.from({ length: 3 }, (_, index) => (
                            <div key={index} className="h-36 animate-pulse rounded-2xl border border-zinc-200 bg-white motion-reduce:animate-none dark:border-zinc-800 dark:bg-zinc-900" />
                        ))}
                    </div>
                    <div className="h-80 animate-pulse rounded-2xl border border-zinc-200 bg-white motion-reduce:animate-none dark:border-zinc-800 dark:bg-zinc-900" />
                </div>
                <span className="sr-only" role="status">{t("cartLoading")}</span>
            </main>
        );
    }

    if (error) {
        return (
            <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-red-200 bg-white px-6 py-10 text-center dark:border-red-900/70 dark:bg-zinc-900">
                    <CircleAlert aria-hidden="true" className="mb-4 size-10 text-red-500" />
                    <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{t("cartLoadErrorTitle")}</h1>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{t("cartLoadErrorDescription")}</p>
                    <button
                        className="mt-6 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outitem-2 focus-visible:outitem-offset-2 focus-visible:outitem-emerald-600"
                        onClick={() => void refetch()}
                        type="button"
                    >
                        {t("tryAgain")}
                    </button>
                </div>
            </main>
        );
    }

    if (!products.length) {
        return (
            <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
                <section className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white px-6 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
                    <span className="mb-5 grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                        <ShoppingCart aria-hidden="true" className="size-8" />
                    </span>
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{t("cartEmptyTitle")}</h1>
                    <p className="mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">{t("cartEmptyDescription")}</p>
                    <Link className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700" href="/shop">
                        {t("browseShop")}<ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
                    </Link>
                </section>
            </main>
        );
    }

    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
            <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                        <span className="grid size-11 place-items-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                            <ShoppingBag aria-hidden="true" className="size-6" />
                        </span>
                        {t("cartTitle")}
                    </h1>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {t("cartItemsInCart")} <span className="font-semibold text-emerald-700 dark:text-emerald-400">{itemCount} {itemCount === 1 ? t("cartItem") : t("cartItems")}</span>
                    </p>
                </div>
                <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 transition hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300" >
                    <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />{t("cartContinueShopping")}
                </Link>
            </header>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
                <section aria-label={t("cartTitle")} className="min-w-0">
                    <div className="mb-3 hidden grid-cols-[minmax(0,1fr)_110px_120px] px-5 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 sm:grid">
                        <span>{t("cartProduct")}</span>
                        <span className="text-center">{t("cartQuantity")}</span>
                        <span className="text-end">{t("cartTotal")}</span>
                    </div>

                    <div className="space-y-3">
                        {products.map((item) => {
                            const product = item.product;
                            const title = product.title;
                            const image = product.imageCover;
                            const quantity = item.count;
                            const unitPrice = Number(item.price);
                            const category = product.category.name;
                            const brand = product.brand.name;

                            return (
                                <article key={item._id} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-colors dark:border-zinc-800 dark:bg-zinc-900 sm:p-5">
                                    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_110px_120px] sm:items-center">
                                        <div className="flex min-w-0 items-center gap-4">
                                            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:size-24">
                                                {image ? (
                                                    <Image alt={title} className="object-cover" fill sizes="(max-width: 640px) 80px, 96px" src={image} />
                                                ) : (
                                                    <div className="grid size-full place-items-center text-zinc-400"><ShoppingBag aria-hidden="true" className="size-7" /></div>
                                                )}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <h2 className="item-clamp-2 font-semibold text-zinc-900 dark:text-zinc-100">{title}</h2>
                                                <div className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                                                    {category && <span>{category}</span>}
                                                    {category && brand && <span aria-hidden="true">·</span>}
                                                    {brand && <span>{brand}</span>}
                                                </div>
                                                <p className="mt-2 font-semibold text-emerald-700 dark:text-emerald-400">{formatPrice(unitPrice)} <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400">/ {t("cartUnitPrice")}</span></p>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-3 sm:justify-center">
                                            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:hidden">{t("cartQuantity")}</span>
                                            <div aria-label={`${t("cartQuantity")}: ${quantity}`} className="inline-flex h-9 items-center overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
                                                <Button
                                                    aria-label="Decrease quantity"
                                                    disabled={quantity <= 1}
                                                    onClick={() => decrease(product._id, item.count)}
                                                    className="grid size-8 place-items-center cursor-pointer text-zinc-500 disabled:opacity-40 dark:text-zinc-400 hover:bg-gray-100"
                                                >
                                                    <Minus aria-hidden="true" className="size-3.5" />
                                                </Button>
                                                <span className="grid min-w-8 place-items-center text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                                                    {quantity}
                                                </span>
                                                <Button
                                                    aria-label="Increase quantity"
                                                    disabled={quantity >= product.quantity}
                                                    onClick={() => increase(product._id, item.count)}
                                                    className="grid size-8 place-items-center cursor-pointer text-emerald-700 disabled:opacity-40 dark:text-emerald-400 hover:bg-gray-100"
                                                >
                                                    <Plus aria-hidden="true" className="size-3.5" />
                                                </Button>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between border-t border-zinc-100 pt-3 sm:justify-end sm:border-0 sm:pt-0 dark:border-zinc-800">
                                            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:hidden">{t("cartTotal")}</span>
                                            <div className="flex items-center gap-3">
                                                <span className="font-bold text-zinc-900 dark:text-zinc-100">{formatPrice(unitPrice * quantity)}</span>
                                                <Button
                                                    onClick={() => { DeleteItem(product._id) }}
                                                    aria-label={t("cartRemoveItem")}
                                                    className="grid size-8 place-items-center rounded-lg bg-red-50 text-red-500 dark:bg-red-950/40 dark:text-red-400 cursor-pointer hover:bg-red-100 transition-all duration-300">
                                                    {isPending && selectedId === product._id ? <Spinner /> : <Trash2 aria-hidden="true" className="size-4" />}
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    <div className="mt-4 flex justify-end">
                        <Button
                            onClick={() => clearMutate()}
                            className="cursor-pointer inline-flex  items-center gap-2 rounded-md px-2 py-1 text-xs text-zinc-500 dark:text-zinc-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300">
                            <Trash2 aria-hidden="true" className="size-3.5" />{t("cartClearItems")}
                        </Button>
                    </div>
                </section>

                <aside className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:sticky lg:top-6">
                    <div className="bg-emerald-700 px-5 py-4 text-white sm:px-6">
                        <h2 className="flex items-center gap-2 font-bold"><ShoppingBag aria-hidden="true" className="size-4" />{t("cartOrderSummary")}</h2>
                        <p className="mt-1 text-xs text-emerald-100">{itemCount} {itemCount === 1 ? t("cartItem") : t("cartItems")}</p>
                    </div>

                    <div className="space-y-4 p-5 sm:p-6">
                        <div className="flex items-start gap-3 rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950/50">
                            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"><Truck aria-hidden="true" className="size-4" /></span>
                            <div>
                                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t("cartFreeShipping")}</p>
                                <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">{t("cartFreeShippingHint")}</p>
                            </div>
                            <Check aria-hidden="true" className="ms-auto mt-1 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        </div>

                        <dl className="space-y-3 text-sm">
                            <div className="flex justify-between gap-4 text-zinc-600 dark:text-zinc-300"><dt>{t("cartSubtotal")}</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">{formatPrice(subtotal)}</dd></div>
                            <div className="flex justify-between gap-4 text-zinc-600 dark:text-zinc-300"><dt>{t("cartShipping")}</dt><dd className="font-semibold text-emerald-600 dark:text-emerald-400">{t("cartFree")}</dd></div>
                            <div className="border-t border-zinc-200 pt-3 dark:border-zinc-700">
                                <div className="flex justify-between gap-4 font-semibold text-zinc-900 dark:text-zinc-100"><dt>{t("cartTotal")}</dt><dd className="text-lg text-emerald-700 dark:text-emerald-400">{formatPrice(subtotal)}</dd></div>
                            </div>
                        </dl>

                        <div className="flex gap-2">
                            <label className="relative min-w-0 flex-1">
                                <Tag aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
                                <input aria-label={t("cartPromoPlaceholder")} className="h-10 w-full rounded-lg border border-zinc-200 bg-white ps-9 pe-3 text-sm text-zinc-900 outitem-none placeholder:text-zinc-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" placeholder={t("cartPromoPlaceholder")} />
                            </label>
                            <button className="h-10 shrink-0 rounded-lg border border-zinc-200 px-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800" type="button">{t("cartApplyPromo")}</button>
                        </div>

                        <Link href={`/checkout/${cartId}`} className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outitem-2 focus-visible:outitem-offset-2 focus-visible:outitem-emerald-600" type="button">
                            <LockKeyhole aria-hidden="true" className="size-4" />{t("cartSecureCheckout")}
                        </Link>

                        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-zinc-100 pt-4 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                            <span className="inline-flex items-center gap-1"><ShieldCheck aria-hidden="true" className="size-3.5 text-emerald-600 dark:text-emerald-400" />{t("securePayment")}</span>
                            <span className="inline-flex items-center gap-1"><LockKeyhole aria-hidden="true" className="size-3.5 text-emerald-600 dark:text-emerald-400" />{t("protectedCheckout")}</span>
                        </div>
                    </div>
                </aside>
            </div>

            <section aria-label={t("cartBenefitsLabel")} className="mt-8 grid grid-cols-2 gap-3 rounded-2xl bg-emerald-50/70 p-4 dark:bg-zinc-900 lg:grid-cols-4 sm:p-5">
                {[
                    { icon: Truck, label: t("featureFreeShipping") },
                    { icon: RotateCcw, label: t("featureEasyReturns") },
                    { icon: ShieldCheck, label: t("securePayment") },
                    { icon: ShoppingBag, label: t("featureSupport") },
                ].map(({ icon: Icon, label }) => (
                    <div className="flex items-center justify-center gap-2 rounded-xl bg-white/80 px-3 py-3 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200" key={label}>
                        <Icon aria-hidden="true" className="size-4 text-emerald-600 dark:text-emerald-400" />{label}
                    </div>
                ))}
            </section>

            {isFetching && <span className="sr-only" role="status">{t("cartLoading")}</span>}
        </main>
    );
}
