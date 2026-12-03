import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10"
      >
        <Link className="text-lg font-bold tracking-tight text-zinc-950" href="/">
          Route Market
        </Link>
        <div className="flex items-center gap-6">
          <Link className="text-sm font-medium text-zinc-600 transition hover:text-emerald-800" href="/shop">
            Shop
          </Link>
          <Link className="text-sm font-medium text-zinc-600 transition hover:text-emerald-800" href="/categories">
            Categories
          </Link>
          <Link className="text-sm font-medium text-zinc-600 transition hover:text-emerald-800" href="/brands">
            Brands
          </Link>
        </div>
      </nav>
    </header>
  );
}
