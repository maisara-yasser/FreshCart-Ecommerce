import { Suspense } from "react";
import Products from "@/features/Products/Products";
import { ProductsFallback, ShopIntro } from "@/features/Products/components/ShopIntro";

export default function ShopPage() {
  return (
    <main className="mx-auto min-h-screen container max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
      <ShopIntro />

      <Suspense fallback={<ProductsFallback />}>
        <Products />
      </Suspense>
    </main>
  );
}
