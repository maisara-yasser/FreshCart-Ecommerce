
import { Suspense } from "react";
import Categories from "@/features/Categories/Categories";
import CategoriesFallback from "@/features/Categories/components/CategoriesFallback";
import HomeClient from "@/features/home/HomeClient";
import Slider from "@/features/home/components/SliderCom";
import Features from "@/features/home/components/Features";

export default function Home() {

  return (
    <>
        <Slider />
        <Features />
        <main className="mx-auto min-h-[calc(100vh-8rem)] w-full container max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 ">
          <Suspense fallback={<CategoriesFallback />}>
            <Categories/>
          </Suspense>
          <HomeClient/>
        </main>
    </>
  );
}
