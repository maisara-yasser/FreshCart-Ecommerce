"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { usePreferences } from "@/providers/PreferencesProvider";

export function SiteFooter() {
  const { t } = usePreferences();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-12">
          <div>
            <Link aria-label="FreshCart home" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100" href="/">
              <ShoppingCart aria-hidden="true" className="size-6 text-emerald-600" />
              <span>FreshCart</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-600 dark:text-zinc-400">{t("footerDescription")}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t("footerExplore")}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <FooterLink href="/shop" label={t("shop")} />
              <FooterLink href="/categories" label={t("categories")} />
              <FooterLink href="/brands" label={t("brands")} />
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t("footerAccount")}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <FooterLink href="/cart" label={t("cart")} />
              <FooterLink href="/register" label={t("register")} />
              <FooterLink href="/login" label={t("login")} />
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-zinc-200 pt-5 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} FreshCart. {t("footerCopyright")}</p>
          <p>Route Market</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link className="text-zinc-600 transition-colors hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-emerald-400" href={href}>
        {label}
      </Link>
    </li>
  );
}
