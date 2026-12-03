"use client";

import { calcRate } from "@/utils/calc-rate";
import { Heart, RotateCcw, ShieldCheck, ShoppingBag, ShoppingCart, Star, Truck, Share2 } from "lucide-react";
import { usePreferences } from "@/providers/PreferencesProvider";
import type { ReactNode } from "react";
import type { ProductInterface } from "@/features/Products/interfaces/product.interface";
import GetImageSrc from "./GetImageSrc";
import ProductInfoTabs from "./ProductInfoTabs";
import ProductCounter from "./ProductCounter";
import AddToCartButton from "@/features/Cart/components/AddToCartButton";

export default function ProductDetailsView({ product }: { product: ProductInterface }) {
  const { locale, t } = usePreferences();
  const money = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    style: "currency", currency: "EGP", maximumFractionDigits: 0,
  });
  const hasDiscount = typeof product.priceAfterDiscount === "number" && product.price > 0 && product.priceAfterDiscount < product.price;
  const finalPrice = hasDiscount ? product.priceAfterDiscount! : product.price;
  const discountPercent = hasDiscount ? Math.round(((product.price - finalPrice) / product.price) * 100) : 0;
  const { fullStars, halfStar, emptyStars } = calcRate(product.ratingsAverage);
  const inStock = product.quantity > 0;

  return (
    <main className="container max-w-7xl pb-12 pt-5">
      <section className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] lg:gap-8">
          <div className="h-fit rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950 sm:p-4">
            <GetImageSrc cover={product.imageCover} imgs={product.images} discountPercent={discountPercent} />
          </div>
          <div className="flex min-w-0 flex-col py-1 sm:py-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">{product.category?.name ?? t("categoryFallback")}</span>
              {product.brand?.name && <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">{product.brand.name}</span>}
            </div>
            <h1 className="mt-3 break-words text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">{product.title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
              <span aria-hidden="true" className="inline-flex items-center gap-0.5">
                {Array.from({ length: fullStars }, (_, index) => <Star className="size-4 fill-amber-400 text-amber-400" key={`full-${index}`} />)}
                {halfStar && <span className="relative inline-flex size-4"><Star className="absolute inset-0 size-4 text-amber-400" /><span className="absolute inset-y-0 start-0 w-1/2 overflow-hidden"><Star className="size-4 max-w-none fill-amber-400 text-amber-400" /></span></span>}
                {Array.from({ length: emptyStars }, (_, index) => <Star className="size-4 text-amber-400" key={`empty-${index}`} />)}
              </span>
              <span className="font-medium text-zinc-700 dark:text-zinc-200">{product.ratingsAverage.toLocaleString(locale === "ar" ? "ar-EG" : "en-US", { maximumFractionDigits: 1 })}</span>
              <span className="text-zinc-500 dark:text-zinc-400">{t("reviewsCount", { count: product.ratingsQuantity })}</span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{money.format(finalPrice)}</span>
              {hasDiscount && <><span className="text-sm text-zinc-400 line-through">{money.format(product.price)}</span><span className="rounded-md bg-red-500 px-2 py-1 text-xs font-bold text-white">-{discountPercent}%</span></>}
            </div>
            <div className="mt-3"><span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${inStock ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-300"}`}><span className={`size-1.5 rounded-full ${inStock ? "bg-emerald-500" : "bg-red-500"}`} />{inStock ? t("inStock") : t("outOfStock")}</span></div>
            <div className="my-5 border-t border-zinc-100 dark:border-zinc-800" />
            <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">{product.description}</p>
            <ProductCounter unitPrice={finalPrice} availableQuantity={product.quantity} />
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <AddToCartButton product={product} isProductItem={false} />
              {/* <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700" type="button"><ShoppingCart className="size-4" />{t("addToCart")}</button> */}
              <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-700 dark:hover:bg-zinc-600 cursor-pointer" type="button"><ShoppingBag className="size-4 " />{t("buyNow")}</button>
              <div className="flex gap-2 sm:col-span-2">
                <button className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-sm font-medium text-zinc-700 transition-colors hover:border-emerald-200 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 cursor-pointer" type="button"><Heart className="size-4" />{t("addToWishlist")}</button>
                <button aria-label={t("shareProduct")} className="grid size-10 place-items-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-emerald-200 hover:text-emerald-700 dark:border-zinc-700 dark:text-zinc-300 cursor-pointer" type="button"><Share2 className="size-4 " /></button>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800 sm:grid-cols-3">
              <Benefit icon={<Truck className="size-4" />} title={t("freeDelivery")} detail={t("ordersOver50")} />
              <Benefit icon={<RotateCcw className="size-4" />} title={t("daysReturn")} detail={t("easyReturn")} />
              <Benefit icon={<ShieldCheck className="size-4" />} title={t("securePayment")} detail={t("protectedCheckout")} />
            </div>
          </div>
        </div>
      </section>
      <ProductInfoTabs description={product.description} ratingsAverage={product.ratingsAverage} ratingsQuantity={product.ratingsQuantity} categoryName={product.category?.name ?? "—"} subcategoryName={product.subcategory?.[0]?.name ?? "—"} brandName={product.brand?.name ?? "—"} sold={product.sold} />
    </main>
  );
}

function Benefit({ icon, title, detail }: { icon: ReactNode; title: string; detail: string }) {
  return <div className="flex items-center gap-2 text-[11px] text-zinc-600 dark:text-zinc-400 sm:text-xs"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300">{icon}</span><span><strong className="block text-zinc-800 dark:text-zinc-200">{title}</strong>{detail}</span></div>;
}
