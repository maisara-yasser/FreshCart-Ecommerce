"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { ProductInterface } from "../interfaces/product.interface";
import AddToCartButton from "../../Cart/components/AddToCartButton";
import { calcRate } from "@/utils/calc-rate";
import { usePreferences } from "@/providers/PreferencesProvider";

export default function ProductItem({ prod }: { prod: ProductInterface }) {
  const { locale, t } = usePreferences();
  const priceFormatter = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0,
  });
  const hasDiscount =
    typeof prod.priceAfterDiscount === "number" &&
    prod.price > 0 &&
    prod.priceAfterDiscount < prod.price;
  const discountPercent = hasDiscount
    ? Math.round(((prod.price - prod.priceAfterDiscount!) / prod.price) * 100)
    : 0;
  const rating = typeof prod.ratingsAverage === "number" ? prod.ratingsAverage : 0;
  const { fullStars, halfStar, emptyStars } = calcRate(rating);

  return (
    <article className="group overflow-hidden rounded-xl border border-zinc-200 bg-white p-3 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/5 dark:border-zinc-800 dark:bg-zinc-900 sm:p-4">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-[#f5f7f6] dark:bg-zinc-800">
        {prod.imageCover ? (
          <Link
            // aria-label={`View ${prod.title} details`}
            // className="absolute inset-0"
            href={`/productdetails/${prod._id}`}
          >
            <Image
              alt={prod.title}
              className="object-cover transition duration-500 group-hover:scale-105"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              src={prod.imageCover}
              unoptimized
            />
          </Link>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-zinc-400">
            {t("imageUnavailable")}
          </div>
        )}
        {hasDiscount && (
          <span className="absolute left-3 top-3 rounded-md bg-red-500 px-2.5 py-1 text-sm font-semibold text-white shadow-sm">
            -{discountPercent}%
          </span>
        )}
      </div>

      <div className="px-1 pb-1 pt-4">
        <div className="flex items-center justify-between gap-2 ">
          <p className="truncate rounded-sm bg-green-100 px-2 py-1 text-xs font-medium text-zinc-600 dark:bg-emerald-950 dark:text-emerald-200">
            {prod.category?.name ?? prod.brand?.name ?? "Route Market"}
          </p>
        </div>

        <h2 className="mt-2 line-clamp-2 min-h-12 text-sm font-semibold leading-6 text-zinc-900 transition-colors hover:text-[#059669] dark:text-zinc-100 sm:text-base">
          <Link href={`/productdetails/${prod._id}`}>{prod.title}</Link>
        </h2>

        <div
          aria-label={t("rated", { rating: rating.toFixed(1), count: prod.ratingsQuantity })}
          className="mt-2 flex flex-col gap-1.5"
        >
          <div className="flex items-center gap-1">
            <span aria-hidden="true" className="inline-flex items-center gap-0.5">
              {Array.from({ length: fullStars }, (_, index) => (
                <Star className="size-4 fill-amber-400 text-amber-400" key={`full-${index}`} />
              ))}
              {halfStar && (
                <span className="relative inline-flex size-4" key="half">
                  <Star className="absolute inset-0 size-4 text-amber-400" />
                  <span className="absolute inset-y-0 start-0 w-1/2 overflow-hidden">
                    <Star className="size-4 max-w-none fill-amber-400 text-amber-400" />
                  </span>
                </span>
              )}
              {Array.from({ length: emptyStars }, (_, index) => (
                <Star className="size-4 text-amber-400" key={`empty-${index}`} />
              ))}
            </span>
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">{rating.toFixed(1)}</span>
          </div>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">{t("reviewsCount", { count: prod.ratingsQuantity })}</span>
        </div>

        <div className="mt-4 flex min-h-7 items-center justify-between gap-2 border-t border-zinc-100 pt-2 dark:border-zinc-800">
          <div >
            <span className="me-1 text-base font-bold text-zinc-950 dark:text-zinc-100">
              {priceFormatter.format(hasDiscount ? prod.priceAfterDiscount! : prod.price)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-zinc-400 line-through">
                {priceFormatter.format(prod.price)}
              </span>
            )}
          </div>
          <div >
            <AddToCartButton product={prod} isProductItem />
          </div>
        </div>

      </div>
    </article>
  );
}
