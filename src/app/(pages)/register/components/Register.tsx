"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole, Mail, Phone, ShoppingBag, UserRound, UserRoundPlus } from "lucide-react";
import { usePreferences } from "@/providers/PreferencesProvider";
import { useForm } from "react-hook-form";
import { BsFacebook } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { registerSchema, registerSchemaType } from "../schema/register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUp } from "../Apis/register.api";
import toast from "react-hot-toast";
import Link from "next/link";
const fieldClassName = "h-12 w-full rounded-lg border border-zinc-200 bg-white ps-10 pe-11 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500";
const iconClassName = "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400";

export default function Register() {
    const { t } = usePreferences();

    const [isLoading, setLoading] = useState(false);
    const router = useRouter();

    const { register, handleSubmit, formState: { errors } } = useForm<registerSchemaType>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
            rePassword: '',
            phone: '',
        }
    });

    async function handleRegister(data: registerSchemaType) {
        setLoading(true);

        try {
            const isSuccess = await signUp(data);
            if (isSuccess) {
                toast.success('Account created successfully');
                setTimeout(() => {
                    router.push('/login')
                }, 500)
            }
        } catch (error) {
            toast.error('Account already exists' + { error });
        } finally {
            setLoading(false);
        }
    }
    return (
        <main className="container max-w-7xl py-8 sm:py-12">
            <section className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:grid-cols-[0.9fr_1.1fr]">
                <aside className="relative hidden min-h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-500 p-10 text-white lg:flex">
                    <div
                        aria-hidden="true"
                        className="absolute -end-20 -top-20 size-64 rounded-full border-[36px] border-white/10"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -bottom-28 -start-20 size-72 rounded-full bg-emerald-300/20 blur-2xl"
                    />
                    <div className="relative">
                        <span className="grid size-12 place-items-center rounded-xl bg-white/15">
                            <ShoppingBag aria-hidden="true" className="size-6" />
                        </span>
                        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
                            {t("registerEyebrow")}
                        </p>
                        <h2 className="mt-3 text-3xl font-bold leading-tight">
                            {t("registerWelcomeMsg")}
                        </h2>
                        <p className="mt-4 max-w-sm text-sm leading-6 text-emerald-50">
                            {t("registerDescription")}
                        </p>
                    </div>
                    <p className="relative mt-12 text-xs text-emerald-100">
                        FreshCart · Route Market
                    </p>
                </aside>

                <div className="p-5 sm:p-8 lg:p-10">
                    <div className="mb-7">
                        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                            FreshCart
                        </p>
                        <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                            {t("registerTitle")}
                        </h1>
                        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                            {t("registerDescription")}
                        </p>
                    </div>

                    <div className="mb-5 grid grid-cols-2 gap-3">
                        <button
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            type="button"
                        >
                            <FcGoogle size={17} />
                            Google
                        </button>
                        <button
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            type="button"
                        >
                            <BsFacebook size={17} color="blue" />
                            Facebook
                        </button>
                    </div>
                    <div className="mb-5 flex items-center gap-3 text-xs text-zinc-400">
                        <span aria-hidden="true" className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
                        <span>{t("or")}</span>
                        <span aria-hidden="true" className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
                    </div>

                    <form
                        onSubmit={handleSubmit(handleRegister)}
                        className="space-y-4">
                        <FormField id="register-name" label={t("registerName")}>
                            <UserRound aria-hidden="true" className={iconClassName} />
                            <input
                                autoComplete="name"
                                {...register("name")}
                                className={fieldClassName}
                                id="register-name"
                                placeholder={t("registerName")}
                            />
                        </FormField>
                        {errors.name?.message && <p className="text-sm  text-red-500">
                            {errors.name?.message}
                        </p>}

                        <FormField id="register-email" label={t("registerEmail")}>
                            <Mail aria-hidden="true" className={iconClassName} />
                            <input
                                autoComplete="email"
                                {...register("email")}
                                className={fieldClassName}
                                id="register-email"
                                placeholder="name@example.com"
                                type="email"
                            />
                        </FormField>
                        {errors.email?.message && <p className="text-sm  text-red-500">
                            {errors.email?.message}
                        </p>}

                        <FormField id="register-phone" label={t("registerPhone")}>
                            <Phone aria-hidden="true" className={iconClassName} />
                            <input
                                autoComplete="tel"
                                {...register("phone")}
                                className={fieldClassName}
                                id="register-phone"
                                inputMode="tel"
                                placeholder={t("registerPhone")}
                                type="tel"
                            />
                        </FormField>
                        {errors.phone?.message && <p className="text-sm  text-red-500">
                            {errors.phone?.message}
                        </p>}

                        <FormField id="register-password" label={t("registerPassword")}>
                            <LockKeyhole aria-hidden="true" className={iconClassName} />
                            <input
                                autoComplete="new-password"
                                {...register("password")}
                                className={fieldClassName}
                                id="register-password"
                                placeholder="••••••••"
                                type="password"
                            />
                            <Eye
                                aria-hidden="true"
                                className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
                            />
                        </FormField>
                        {errors.password?.message && <p className="text-sm  text-red-500">
                            {errors.password?.message}
                        </p>}

                        <FormField
                            id="register-confirm-password"
                            label={t("registerConfirmPassword")}
                        >
                            <LockKeyhole aria-hidden="true" className={iconClassName} />
                            <input
                                autoComplete="new-password"
                                {...register("rePassword")}
                                className={fieldClassName}
                                id="register-confirm-password"
                                placeholder="••••••••"
                                type="password"
                            />
                            <EyeOff
                                aria-hidden="true"
                                className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
                            />
                        </FormField>
                        {errors.rePassword?.message && <p className="text-sm  text-red-500">
                            {errors.rePassword?.message}
                        </p>}
                        <button
                            className="inline-flex gap-1.5 h-12 w-full items-center justify-center rounded-lg bg-[#059669] px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-emerald-500"
                            disabled={isLoading}
                            type="submit"
                        >
                            <UserRoundPlus size={20} /> {isLoading ? t("registerLoading") : t("registerButton")}
                        </button>
                    </form>
                    <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-300">
                        {t("alreadyHaveAccount")}{" "}
                        <Link href={'/login'} className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
                            {t("signIn")}
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}

function FormField({ id, label, children }: { id: string; label: string; children: ReactNode }) {
    return (
        <div>
            <label className=" block text-sm font-medium text-zinc-700 dark:text-zinc-200" htmlFor={id}>
                {label}<span aria-hidden="true" className="ms-1 text-red-500">*</span>
            </label>
            <div className="relative">
                {children}
            </div>
        </div>
    );
}
