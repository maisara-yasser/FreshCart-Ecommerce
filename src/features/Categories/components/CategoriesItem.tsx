'use client';

import Image from "next/image";
import { CategoriesInterface } from "../interfaces/categories.interface";

export default function CategoriesItem({ category }: { category: CategoriesInterface }) {
    return (
        <>

            <a
                className="group cursor-pointer rounded-lg border border-zinc-200 bg-white p-4 text-center text-zinc-800 shadow-sm transition hover:text-emerald-600 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:text-emerald-400"
                href={`/categories/${category._id}`}
            >
                <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-emerald-50 transition group-hover:bg-emerald-100 dark:bg-zinc-800 dark:group-hover:bg-emerald-950">
                    <Image
                        alt={category.name}
                        loading="lazy"
                        width={300}
                        height={300}
                        decoding="async"
                        data-nimg={1}
                        className="w-full h-full object-cover"
                        src={category.image}
                        style={{ color: "transparent" }}
                    />
                </div>
                <h3 className="font-medium">{category.name}</h3>
            </a>
        </>
    );
}
