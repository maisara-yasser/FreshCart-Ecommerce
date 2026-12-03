import type { Brand } from "@/interfaces/brands/brand.interface";

type BrandGridProps = {
  brands: Brand[];
};

export function BrandGrid({ brands }: BrandGridProps) {
  if (brands.length === 0) {
    return <p className="mt-10 text-zinc-600 dark:text-zinc-300">Brands will be added soon.</p>;
  }

  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {brands.map((brand) => (
        <li className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900" key={brand.id}>
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-100">{brand.name}</h2>
          <p className="mt-2 leading-6 text-zinc-600 dark:text-zinc-300">{brand.description}</p>
        </li>
      ))}
    </ul>
  );
}

