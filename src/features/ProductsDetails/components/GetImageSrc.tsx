"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { usePreferences } from "@/providers/PreferencesProvider";

export default function GetImageSrc({
    cover,
    imgs,
    discountPercent = 0,
}: {
    cover: string;
    imgs: string[];
    discountPercent?: number;
}) {
    const [src, setSrc] = useState(cover);
    const { t } = usePreferences();

    return (
        <div>
            <div className="relative my-3 aspect-[4/5] w-full">
                {discountPercent > 0 && (
                    <span className="absolute left-3 top-3 z-10 rounded-md bg-red-500 px-2.5 py-1.5 text-sm font-bold text-white shadow-sm">
                        -{discountPercent}%
                    </span>
                )}
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={src}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute inset-0"
                        exit={{ opacity: 0, scale: 0.98 }}
                        initial={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                    >
                        <Image
                            src={src}
                            alt={t("mainProductImage")}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-contain"
                        />
                    </motion.div>
                </AnimatePresence>
            </div>
            <div
                aria-label={t("productImageThumbnails")}
                className="w-full overflow-x-auto overscroll-x-contain pb-2"
                role="region"
                style={{ scrollbarColor: "#a1a1aa #f4f4f5", scrollbarWidth: "thin" }}
                tabIndex={0}
            >
                <div className="flex w-max min-w-full justify-center gap-2 px-1">
                    {imgs.map((img, index) => (
                        <motion.button
                            key={img || index}
                            type="button"
                            aria-label={t("showProductImage", { index: index + 1 })}
                            aria-pressed={src === img}
                            onClick={() => setSrc(img)}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.92 }}
                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                            className={`shrink-0 overflow-hidden rounded-md border-2 ${src === img ? "border-[#059669]" : "border-transparent"}`}
                        >
                            <Image
                                src={img}
                                alt={t("productThumbnail", { index: index + 1 })}
                                width={60}
                                height={60}
                                className="size-14 object-cover"
                            />
                        </motion.button>
                    ))}
                </div>
            </div>
        </div>
    )
}
