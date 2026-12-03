"use client";

import { LockKeyhole, LogIn, Mail, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { BsFacebook } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { usePreferences } from "@/providers/PreferencesProvider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, loginSchemaType } from "../schema/Login.schema";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useState } from "react";

const fieldClassName = "h-12 w-full rounded-lg border border-zinc-200 bg-white ps-10 pe-11 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500";
const iconClassName = "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400";

export default function LoginForm() {
    const { t } = usePreferences();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm<loginSchemaType>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });
    async function handleLogin(data: loginSchemaType) {
        setLoading(true);
        const res = await signIn('credentials', {
            ...data,
            redirect: false,
            callbackUrl: '/'
        })

        console.log(res);
        if (res?.ok) {
            toast.success('login successful')
            router.push('/')
            setLoading(false)
        } else {
            toast.error('incorrect email or password')
            setLoading(false)
        }
    }
    return (
        <main className="container max-w-7xl py-8 sm:py-12">
            <section className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:grid-cols-[0.9fr_1.1fr]">
                <aside className="relative flex min-h-44 flex-col justify-between overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-500 p-5 text-white sm:p-8 lg:min-h-full lg:p-10">
                    <div
                        aria-hidden="true"
                        className="absolute -end-20 -top-20 size-64 rounded-full border-[36px] border-white/10"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -bottom-28 -start-20 size-72 rounded-full bg-emerald-300/20 blur-2xl"
                    />
                    <div className="relative hidden lg:block">
                        <span className="grid size-12 place-items-center rounded-xl bg-white/15">
                            <ShoppingBag aria-hidden="true" className="size-6" />
                        </span>
                        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
                            {t("loginEyebrow")}
                        </p>
                        <h2 className="mt-3 text-3xl font-bold leading-tight">
                            {t("loginTitle")}
                        </h2>
                        <p className="mt-4 max-w-sm text-sm leading-6 text-emerald-50">
                            {t("loginDescription")}
                        </p>
                    </div>
                    <div className="relative mx-auto my-1 w-full max-w-md overflow-hidden rounded-xl bg-white shadow-lg lg:my-8">
                        <Image
                            alt={t("loginProduceImageAlt")}
                            className="h-auto w-full"
                            height={824}
                            priority
                            src="/images/login-produce-cart.png"
                            width={1280}
                        />
                    </div>
                    <p className="relative mt-2 hidden text-xs text-emerald-100 lg:block">
                        FreshCart · Route Market
                    </p>
                </aside>

                <div className="p-5 sm:p-8 lg:p-10">
                    <div className="mb-7">
                        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                            FreshCart
                        </p>
                        <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                            {t("loginTitle")}
                        </h1>
                        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                            {t("loginDescription")}
                        </p>
                    </div>

                    <div className="mb-5 grid grid-cols-2 gap-3">
                        <button
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            type="button"
                        >
                            <FcGoogle aria-hidden="true" size={17} />
                            {t("loginContinueWithGoogle")}
                        </button>
                        <button
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            type="button"
                        >
                            <BsFacebook aria-hidden="true" color="blue" size={17} />
                            {t("loginContinueWithFacebook")}
                        </button>
                    </div>

                    <div className="mb-5 flex items-center gap-3 text-xs text-zinc-400">
                        <span
                            aria-hidden="true"
                            className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700"
                        />
                        <span>{t("or")}</span>
                        <span
                            aria-hidden="true"
                            className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700"
                        />
                    </div>

                    <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
                        <div>
                            <label
                                className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-200"
                                htmlFor="login-email"
                            >
                                {t("registerEmail")}
                            </label>
                            <div className="relative">
                                <Mail aria-hidden="true" className={iconClassName} />
                                <input
                                    autoComplete="email"
                                    {...register("email")}
                                    className={fieldClassName}
                                    id="login-email"
                                    placeholder="name@example.com"
                                    type="email"
                                />
                            </div>
                            {errors.email?.message && <p className="text-sm  text-red-500">
                                {errors.email?.message}
                            </p>}
                        </div>

                        <div>
                            <label
                                className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-200"
                                htmlFor="login-password"
                            >
                                {t("registerPassword")}
                            </label>
                            <div className="relative">
                                <LockKeyhole aria-hidden="true" className={iconClassName} />
                                <input
                                    autoComplete="current-password"
                                    {...register("password")}
                                    className={fieldClassName}
                                    id="login-password"
                                    placeholder="••••••••"
                                    type="password"
                                />
                            </div>
                            {errors.password?.message && <p className="text-sm  text-red-500">
                                {errors.password?.message}
                            </p>}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                            <label className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
                                <input
                                    className="size-4 accent-emerald-600"
                                    type="checkbox"
                                />
                                {t("rememberMe")}
                            </label>
                            <span className="font-medium text-emerald-700 dark:text-emerald-400">
                                {t("forgotPassword")}
                            </span>
                        </div>

                        <button
                            className=" inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 "
                            type="submit"
                        >
                            <LogIn aria-hidden="true" className="size-4" />
                            {t("signIn")}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-300">
                        {t("noAccountYet")}{" "}
                        <Link href={'/register'} className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
                            {t("register")}
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
