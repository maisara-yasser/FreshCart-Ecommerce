"use client";

import { useForm } from "react-hook-form";
import { usePreferences } from "@/providers/PreferencesProvider";
import type { ShippingAddressType } from "@/interfaces/checkout/checkout.interface";
import { onlinePayment } from "../actions/pay.actions";
import { CreditCard } from "lucide-react";

export default function Checkout({ cartId }: { cartId: string }) {
    const { t } = usePreferences();
    const { register, handleSubmit, formState: { errors }, } = useForm<ShippingAddressType>({
        defaultValues: {
            shippingAddress: {
                details: "",
                phone: "",
                city: "",
            },
        },
    });

    const handleCheckoutSubmit = async function (data: ShippingAddressType) {
        try {
            console.log(data);

            const res = await onlinePayment(cartId, data);
            // console.log(res);
            if(res.status === 'success')
                window.location.href = res.session.url
        } catch (error) {
            console.log(error);
            
        }

    }

    const inputClassName = "mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <section className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                    {t("checkoutTitle")}
                </h1>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {t("checkoutDescription")}
                </p>

                <form className="mt-6 space-y-5" onSubmit={handleSubmit(handleCheckoutSubmit)}>
                    <div>
                        <label className="text-sm font-medium text-zinc-800 dark:text-zinc-200" htmlFor="shipping-details">
                            {t("checkoutAddressDetails")}
                        </label>
                        <textarea
                            id="shipping-details"
                            {...register("shippingAddress.details", { required: t("required") })}
                            aria-invalid={Boolean(errors.shippingAddress?.details)}
                            className={`${inputClassName} min-h-24 resize-y`}
                            placeholder={t("checkoutAddressPlaceholder")}
                        />
                        {errors.shippingAddress?.details && <p className="mt-1 text-sm text-red-600">{errors.shippingAddress.details.message}</p>}
                    </div>

                    <div>
                        <label className="text-sm font-medium text-zinc-800 dark:text-zinc-200" htmlFor="shipping-phone">
                            {t("registerPhone")}
                        </label>
                        <input
                            id="shipping-phone"
                            type="tel"
                            {...register("shippingAddress.phone", { required: t("required") })}
                            aria-invalid={Boolean(errors.shippingAddress?.phone)}
                            className={inputClassName}
                            placeholder={t("checkoutPhonePlaceholder")}
                        />
                        {errors.shippingAddress?.phone && <p className="mt-1 text-sm text-red-600">{errors.shippingAddress.phone.message}</p>}
                    </div>

                    <div>
                        <label className="text-sm font-medium text-zinc-800 dark:text-zinc-200" htmlFor="shipping-city">
                            {t("checkoutCity")}
                        </label>
                        <input
                            id="shipping-city"
                            {...register("shippingAddress.city", { required: t("required") })}
                            aria-invalid={Boolean(errors.shippingAddress?.city)}
                            className={inputClassName}
                            placeholder={t("checkoutCityPlaceholder")}
                        />
                        {errors.shippingAddress?.city && <p className="mt-1 text-sm text-red-600">{errors.shippingAddress.city.message}</p>}
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 cursor-pointer" type="submit">
                        {t("checkoutSubmit")} <CreditCard size={20}/>
                    </button>
                </form>
            </section>
        </main>
    );
}
