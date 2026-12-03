"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import type { MessageKey } from "@/lib/preferences";
import { usePreferences } from "@/providers/PreferencesProvider";

const routeLabels: Record<string, MessageKey> = {
  shop: "shop",
  categories: "categories",
  brands: "brands",
  cart: "cartTitle",
  checkout: "checkout",
};

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function BreadcrumbsFallback() {
  const { t } = usePreferences();
  return (
    <nav aria-label={t("breadcrumb")} className="container max-w-7xl py-3">
      <ol className="flex items-center gap-2 text-sm">
        <li className="font-medium text-zinc-900 dark:text-zinc-100">{t("home")}</li>
      </ol>
    </nav>
  );
}

function formatSegment(segment: string) {
  return decodeURIComponent(segment)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function Breadcrumbs() {
  const pathname = usePathname() || "/";
  const { t } = usePreferences();
  const segments = pathname.split("/").filter(Boolean);
  const items: BreadcrumbItem[] = [{ label: t("home"), href: "/" }];

  if (segments[0] === "checkout") {
    items.push({ label: t("checkout") });
  } else if (segments[0] === "productdetails") {
    items.push({ label: t("shop"), href: "/shop" });
    items.push({ label: t("productDetails") });
  } else {
    segments.forEach((segment, index) => {
      const href = `/${segments.slice(0, index + 1).join("/")}`;
      items.push({
        label: routeLabels[segment] ? t(routeLabels[segment]) : formatSegment(segment),
        href: index < segments.length - 1 ? href : undefined,
      });
    });
  }

  return (
    <nav aria-label={t("breadcrumb")} className="container max-w-7xl py-3 text-zinc-700 dark:text-zinc-300">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li className="flex items-center gap-2" key={`${item.label}-${index}`}>
              {index > 0 && <ChevronRight aria-hidden="true" className="size-3.5 text-zinc-400 rtl:rotate-180" />}
              {item.href && !isCurrent ? (
                <Link className="text-zinc-500 transition-colors hover:text-[#059669] dark:text-zinc-400" href={item.href}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-zinc-900 dark:text-zinc-100">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
