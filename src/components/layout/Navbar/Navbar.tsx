"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ClipboardList, Home, Languages, LogIn, LogOut, Menu, Moon, Shapes, ShoppingBag, ShoppingCart, Sun, Tags, UserPlus, UserRound, X } from "lucide-react";
import type { MessageKey } from "@/lib/preferences";
import { usePreferences } from "@/providers/PreferencesProvider";
import { signOut, useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { CartRes } from "@/interfaces/cart/cart.interface";

const links: { label: MessageKey; href: string; icon: typeof Home }[] = [
    { label: "home", href: "/", icon: Home },
    { label: "shop", href: "/shop", icon: ShoppingBag },
    { label: "categories", href: "/categories", icon: Shapes },
    { label: "brands", href: "/brands", icon: Tags },
    { label: "orders", href: "/allorders", icon: ClipboardList },
    // { label: "cart", href: "/cart", icon: ShoppingCart },
];

export default function Navbar() {
    const { data: cartData } = useQuery<CartRes>({
        queryKey: ["cart"],
        queryFn: async () => {
            const response = await fetch("/api/cart");
            const result = await response.json();

            if (!response.ok || result.status === 401 || !result.payload?.data) {
                throw new Error(result.message ?? t("cartLoadErrorDescription"));
            }

            return result as CartRes;
        },
    });
    const count = cartData?.payload?.numOfCartItems ?? 0;
    
    const { status, data } = useSession();

    const [menuOpen, setMenuOpen] = useState(false);
    const [accountMenuOpen, setAccountMenuOpen] = useState(false);
    const { locale, theme, t, setLocale, toggleTheme } = usePreferences();

    function handleLogOut() {
        signOut({ callbackUrl: '/', redirect: true })
    }

    return (
        <header className="border-b fixed z-20 top-0 right-0 left-0 border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-950">
            <nav
                aria-label={t("mainNavigation")}
                className="mx-auto flex min-h-16 container max-w-7xl flex-wrap items-center justify-between px-4 py-3 sm:px-6 lg:px-10"
            >
                <Link
                    className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-100"
                    href="/"
                    onClick={() => setMenuOpen(false)}
                >
                    <svg aria-label="FreshCart" className="navbar-logo" role="img" width={166} height={32} viewBox="0 0 166 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_54_20518)">
                            <path d="M8.38676 25.6638C9.90773 25.6638 11.1408 24.4309 11.1408 22.9099C11.1408 21.3889 9.90773 20.1559 8.38676 20.1559C6.86579 20.1559 5.63281 21.3889 5.63281 22.9099C5.63281 24.4309 6.86579 25.6638 8.38676 25.6638Z" strokeWidth="1.32414" strokeMiterlimit={10} strokeLinecap="round" stroke="#059669" />
                            <path d="M7.19922 9.48587H23.8583" strokeWidth="1.32414" strokeMiterlimit={10} strokeLinecap="round" stroke="#059669" />
                            <path d="M8.66016 12.8177H23.1327" strokeWidth="1.32414" strokeMiterlimit={10} strokeLinecap="round" stroke="#059669" />
                            <path d="M7.91016 20.1549H18.7C19.8817 20.1549 20.9344 19.4041 21.3185 18.2858L25.7655 5.34804C26.1497 4.22981 27.2014 3.4791 28.3841 3.4791H31.6191" strokeWidth="1.32414" strokeMiterlimit={10} strokeLinecap="round" stroke="#059669" />
                            <path d="M8.38602 23.3075C8.60569 23.3075 8.78376 23.1294 8.78376 22.9098C8.78376 22.6901 8.60569 22.5121 8.38602 22.5121C8.16636 22.5121 7.98828 22.6901 7.98828 22.9098C7.98828 23.1294 8.16636 23.3075 8.38602 23.3075Z" strokeWidth="1.10345" strokeMiterlimit={10} strokeLinecap="round" stroke="#059669" />
                            <path d="M18.3985 25.6638C19.9194 25.6638 21.1524 24.4309 21.1524 22.9099C21.1524 21.3889 19.9194 20.1559 18.3985 20.1559C16.8775 20.1559 15.6445 21.3889 15.6445 22.9099C15.6445 24.4309 16.8775 25.6638 18.3985 25.6638Z" strokeWidth="1.32414" strokeMiterlimit={10} strokeLinecap="round" stroke="#059669" />
                            <path d="M18.3977 23.3075C18.6173 23.3075 18.7955 23.1294 18.7955 22.9097C18.7955 22.6901 18.6173 22.512 18.3977 22.512C18.1781 22.512 18 22.6901 18 22.9097C18 23.1294 18.1781 23.3075 18.3977 23.3075Z" strokeWidth="1.10345" strokeMiterlimit={10} strokeLinecap="round" stroke="#059669" />
                            <path d="M21.869 16.673H7.3766C6.8914 16.673 6.46557 16.3366 6.33229 15.8471L3.87404 6.84261C3.75117 6.3936 4.07289 5.94568 4.51853 5.94568H23.0976" strokeWidth="1.32414" strokeMiterlimit={10} strokeLinecap="round" stroke="#059669" />
                            <path d="M1.03125 27.3827C1.03125 27.3827 11.6222 23.7989 25.9147 27.3827" strokeWidth="1.32414" strokeMiterlimit={10} strokeLinecap="round" stroke="#059669" />
                            <path d="M37.707 25.8064V6.5462H50.4593V9.90357H41.7791V14.4929H49.613V17.8503H41.7791V25.8064H37.707Z" fill="currentColor" />
                            <path d="M52.0938 25.8065V11.3613H55.9777V13.8816H56.1282C56.3916 12.9851 56.8336 12.3079 57.4543 11.8503C58.075 11.3863 58.7897 11.1544 59.5985 11.1544C59.799 11.1544 60.0154 11.1669 60.2473 11.192C60.4793 11.217 60.6831 11.2515 60.8587 11.2954V14.8503C60.6706 14.7939 60.4103 14.7438 60.0781 14.6998C59.7458 14.6559 59.4417 14.634 59.1659 14.634C58.5765 14.634 58.0499 14.7625 57.5859 15.0196C57.1283 15.2704 56.7646 15.6215 56.495 16.0729C56.2317 16.5243 56.1 17.0447 56.1 17.634V25.8065H52.0938Z" fill="currentColor" />
                            <path d="M68.045 26.0886C66.5591 26.0886 65.2801 25.7876 64.208 25.1858C63.1422 24.5775 62.3209 23.7186 61.744 22.6089C61.1673 21.4929 60.8789 20.1732 60.8789 18.6497C60.8789 17.1638 61.1673 15.8597 61.744 14.7374C62.3209 13.6152 63.1328 12.7405 64.1799 12.1136C65.2331 11.4867 66.4682 11.1732 67.8852 11.1732C68.8381 11.1732 69.7253 11.3268 70.5466 11.634C71.3742 11.935 72.0952 12.3895 72.7096 12.9976C73.3303 13.6058 73.8131 14.3707 74.1579 15.2923C74.5027 16.2077 74.6751 17.2798 74.6751 18.5086V19.6089H62.4777V17.1262H70.904C70.904 16.5494 70.7786 16.0384 70.5277 15.5932C70.277 15.1481 69.929 14.8001 69.4839 14.5494C69.045 14.2923 68.534 14.1637 67.951 14.1637C67.3428 14.1637 66.8037 14.3048 66.3335 14.5869C65.8695 14.8629 65.5058 15.2358 65.2425 15.7061C64.9792 16.17 64.8444 16.6873 64.8381 17.2578V19.6183C64.8381 20.333 64.9697 20.9506 65.2331 21.471C65.5027 21.9913 65.8821 22.3926 66.371 22.6748C66.8601 22.9569 67.44 23.0979 68.1108 23.0979C68.556 23.0979 68.9636 23.0352 69.3334 22.9098C69.7034 22.7844 70.02 22.5963 70.2833 22.3456C70.5466 22.0948 70.7472 21.7876 70.8851 21.424L74.5905 21.6684C74.4024 22.5588 74.0168 23.3361 73.4337 24.0007C72.8569 24.6591 72.1109 25.1732 71.1955 25.5431C70.2864 25.9067 69.2363 26.0886 68.045 26.0886Z" fill="currentColor" />
                            <path d="M88.5138 15.4804L84.8461 15.7061C84.7834 15.3926 84.6487 15.1105 84.4417 14.8597C84.2348 14.6026 83.9621 14.3989 83.6235 14.2484C83.2912 14.0917 82.8931 14.0133 82.4292 14.0133C81.8085 14.0133 81.2849 14.1449 80.8586 14.4083C80.4323 14.6653 80.2191 15.0102 80.2191 15.4428C80.2191 15.7876 80.357 16.0792 80.633 16.3174C80.9088 16.5557 81.3822 16.7468 82.053 16.891L84.6674 17.4177C86.0718 17.7061 87.1189 18.17 87.8085 18.8095C88.4982 19.4491 88.8429 20.2891 88.8429 21.33C88.8429 22.2766 88.564 23.1073 88.006 23.822C87.4542 24.5368 86.6956 25.0948 85.7302 25.496C84.7709 25.891 83.6643 26.0886 82.4104 26.0886C80.4982 26.0886 78.9746 25.6904 77.8398 24.8941C76.7113 24.0917 76.0498 23.0008 75.8555 21.6215L79.7959 21.4145C79.915 21.9976 80.2034 22.4427 80.6611 22.7499C81.1189 23.0509 81.7051 23.2013 82.4198 23.2013C83.1219 23.2013 83.6862 23.0666 84.1126 22.797C84.5451 22.5211 84.7646 22.1669 84.7709 21.7343C84.7646 21.3706 84.611 21.0728 84.3101 20.8409C84.0091 20.6026 83.5452 20.4208 82.9182 20.2954L80.4166 19.797C79.006 19.5148 77.9558 19.0259 77.2662 18.3299C76.5828 17.634 76.2411 16.7468 76.2411 15.6684C76.2411 14.7405 76.4919 13.9412 76.9934 13.2704C77.5013 12.5995 78.2128 12.0823 79.1282 11.7186C80.0498 11.3549 81.1282 11.1732 82.3633 11.1732C84.1878 11.1732 85.6235 11.5587 86.6705 12.3299C87.7239 13.1011 88.3383 14.1512 88.5138 15.4804Z" fill="currentColor" />
                            <path d="M94.5804 17.4553V25.8064H90.5742V6.5462H94.4676V13.9099H94.6369C94.9629 13.0571 95.4895 12.3895 96.2169 11.9067C96.9441 11.4177 97.8563 11.1732 98.9535 11.1732C99.9566 11.1732 100.831 11.3926 101.577 11.8314C102.33 12.264 102.913 12.8879 103.326 13.7029C103.747 14.5117 103.953 15.4804 103.947 16.6089V25.8064H99.9409V17.3237C99.9472 16.4333 99.7216 15.7406 99.2639 15.2453C98.8125 14.7499 98.1792 14.5023 97.3642 14.5023C96.8187 14.5023 96.336 14.6183 95.9158 14.8503C95.5021 15.0822 95.176 15.4208 94.9378 15.8659C94.7058 16.3048 94.5867 16.8346 94.5804 17.4553Z" fill="currentColor" />
                            <path d="M123.372 13.2892H119.252C119.177 12.7562 119.024 12.2828 118.792 11.8691C118.559 11.4491 118.262 11.0917 117.898 10.797C117.534 10.5023 117.114 10.2766 116.637 10.1199C116.168 9.96315 115.657 9.88478 115.104 9.88478C114.108 9.88478 113.24 10.1324 112.5 10.6277C111.76 11.1167 111.186 11.8314 110.779 12.7719C110.371 13.7061 110.167 14.8409 110.167 16.1763C110.167 17.5493 110.371 18.703 110.779 19.6372C111.193 20.5713 111.769 21.2766 112.509 21.7531C113.249 22.2296 114.105 22.4678 115.076 22.4678C115.623 22.4678 116.126 22.3958 116.591 22.2516C117.06 22.1074 117.478 21.8973 117.842 21.6215C118.205 21.3394 118.506 20.9976 118.744 20.5963C118.989 20.1951 119.158 19.7374 119.252 19.2233L123.372 19.2421C123.264 20.1262 122.998 20.9788 122.572 21.8002C122.152 22.6152 121.585 23.3456 120.87 23.9913C120.161 24.6308 119.315 25.1387 118.33 25.5148C117.353 25.8848 116.246 26.0697 115.01 26.0697C113.293 26.0697 111.757 25.681 110.402 24.9035C109.054 24.1262 107.989 23.0008 107.206 21.5274C106.428 20.0541 106.039 18.2704 106.039 16.1763C106.039 14.076 106.434 12.2891 107.224 10.8158C108.014 9.34246 109.086 8.2202 110.441 7.44904C111.795 6.67162 113.318 6.2829 115.01 6.2829C116.126 6.2829 117.162 6.43964 118.114 6.75311C119.073 7.0666 119.923 7.52427 120.663 8.12616C121.402 8.72176 122.005 9.45218 122.468 10.3174C122.939 11.1826 123.24 12.1732 123.372 13.2892Z" fill="currentColor" />
                            <path d="M129.542 26.0792C128.62 26.0792 127.8 25.9193 127.078 25.5995C126.357 25.2735 125.787 24.7939 125.366 24.1606C124.953 23.5211 124.746 22.7248 124.746 21.7719C124.746 20.9694 124.894 20.2954 125.188 19.75C125.483 19.2045 125.884 18.7656 126.392 18.4333C126.899 18.1011 127.476 17.8503 128.123 17.681C128.774 17.5117 129.457 17.3926 130.173 17.3237C131.013 17.2358 131.69 17.1544 132.204 17.0791C132.718 16.9976 133.091 16.8784 133.323 16.7217C133.554 16.5651 133.671 16.333 133.671 16.0258V15.9694C133.671 15.3738 133.483 14.913 133.106 14.5869C132.737 14.2609 132.21 14.098 131.527 14.098C130.805 14.098 130.232 14.2579 129.805 14.5775C129.379 14.891 129.097 15.286 128.959 15.7625L125.254 15.4616C125.442 14.5838 125.811 13.8252 126.364 13.1857C126.915 12.54 127.627 12.0446 128.498 11.6998C129.376 11.3487 130.392 11.1732 131.546 11.1732C132.348 11.1732 133.116 11.2672 133.85 11.4553C134.59 11.6433 135.244 11.935 135.815 12.3299C136.392 12.7248 136.846 13.2327 137.179 13.8534C137.511 14.4678 137.677 15.2045 137.677 16.0635V25.8064H133.877V23.8032H133.765C133.533 24.2547 133.223 24.6528 132.834 24.9976C132.445 25.3361 131.978 25.6027 131.432 25.797C130.887 25.9851 130.257 26.0792 129.542 26.0792ZM130.69 23.3143C131.279 23.3143 131.8 23.1982 132.251 22.9663C132.702 22.728 133.057 22.4083 133.314 22.007C133.571 21.6058 133.699 21.1513 133.699 20.6434V19.1105C133.574 19.1919 133.402 19.2672 133.182 19.3361C132.969 19.3989 132.728 19.4585 132.458 19.5148C132.188 19.565 131.918 19.6121 131.649 19.6559C131.379 19.6935 131.135 19.728 130.915 19.7594C130.445 19.8283 130.034 19.9381 129.683 20.0886C129.332 20.239 129.06 20.4427 128.865 20.6998C128.671 20.9506 128.574 21.2641 128.574 21.6403C128.574 22.1857 128.771 22.6026 129.166 22.891C129.568 23.1732 130.076 23.3143 130.69 23.3143Z" fill="currentColor" />
                            <path d="M139.992 25.8065V11.3613H143.877V13.8816H144.027C144.291 12.9851 144.732 12.3079 145.353 11.8503C145.974 11.3863 146.688 11.1544 147.497 11.1544C147.698 11.1544 147.914 11.1669 148.146 11.192C148.378 11.217 148.582 11.2515 148.757 11.2954V14.8503C148.569 14.7939 148.309 14.7438 147.977 14.6998C147.644 14.6559 147.341 14.634 147.064 14.634C146.475 14.634 145.948 14.7625 145.485 15.0196C145.027 15.2704 144.663 15.6215 144.394 16.0729C144.131 16.5243 143.998 17.0447 143.998 17.634V25.8065H139.992Z" fill="currentColor" />
                            <path d="M158.441 11.3613V14.3707H149.742V11.3613H158.441ZM151.717 7.90045H155.723V21.3675C155.723 21.7374 155.78 22.0258 155.892 22.2328C156.005 22.4334 156.162 22.5745 156.363 22.6559C156.57 22.7375 156.808 22.7782 157.077 22.7782C157.265 22.7782 157.453 22.7625 157.642 22.7312C157.83 22.6936 157.973 22.6653 158.075 22.6465L158.704 25.6278C158.504 25.6904 158.221 25.7625 157.858 25.844C157.494 25.9318 157.053 25.985 156.532 26.0039C155.566 26.0415 154.72 25.913 153.993 25.6183C153.271 25.3237 152.711 24.866 152.309 24.2453C151.908 23.6246 151.711 22.8409 151.717 21.8942V7.90045Z" fill="currentColor" />
                        </g>
                        <defs>
                            <clipPath id="clip0_54_20518">
                                <rect width="165.16" height={32} fill="white" />
                            </clipPath>
                        </defs>
                    </svg>
                </Link>

                <div className="flex items-center gap-1 lg:order-3">
                    <button
                        aria-label={theme === "dark" ? t("switchToLight") : t("switchToDark")}
                        className="inline-flex size-10 items-center justify-center rounded-md border border-zinc-200 text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                        onClick={toggleTheme}
                        type="button"
                    >
                        {theme === "dark" ? <Sun aria-hidden="true" size={20} /> : <Moon aria-hidden="true" size={20} />}
                    </button>
                    <button
                        aria-label={locale === "en" ? t("switchToArabic") : t("switchToEnglish")}
                        className="hidden min-h-10 min-w-10 items-center justify-center gap-2 rounded-md border border-zinc-200 px-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 lg:inline-flex"
                        onClick={() => setLocale(locale === "en" ? "ar" : "en")}
                        type="button"
                    >
                        <Languages size={20} />
                        {locale === "en" ? "عربي" : "EN"}
                    </button>
                    <div className="relative order-last hidden lg:block">
                        <button
                            aria-controls="account-menu"
                            aria-expanded={accountMenuOpen}
                            aria-label={t("accountMenu")}
                            className={`inline-flex size-10 items-center justify-center rounded-md border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${status === "authenticated"
                                ? "border-emerald-600 bg-emerald-600 text-white hover:border-emerald-700 hover:bg-emerald-700"
                                : "border-zinc-200 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                                }`}
                            onClick={() => setAccountMenuOpen((open) => !open)}
                            type="button"
                        >
                            <UserRound aria-hidden="true" size={20} />
                        </button>
                        {accountMenuOpen && (
                            <div
                                className="absolute end-0 top-full z-50 mt-2 w-48 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
                                id="account-menu"
                                aria-label={t("accountMenu")}
                            >
                                {status === "authenticated" ? <>
                                    <h4 className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 ">Welcome <span className="underline font-bold text-emerald-600">{data.user.name}</span></h4>
                                    <div aria-hidden="true" className="my-1 border-t border-zinc-200 dark:border-zinc-700" />
                                    <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 cursor-pointer" onClick={() => { setAccountMenuOpen(false); handleLogOut() }} type="button">
                                        <LogOut aria-hidden="true" className="size-4" />{t("logout")}
                                    </button>
                                </> : <>
                                    <Link className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800" href="/login" onClick={() => setAccountMenuOpen(false)}>
                                        <LogIn aria-hidden="true" className="size-4" />{t("login")}
                                    </Link>
                                    <div aria-hidden="true" className="my-1 border-t border-zinc-200 dark:border-zinc-700" />
                                    <Link className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800" href="/register" onClick={() => setAccountMenuOpen(false)}>
                                        <UserPlus aria-hidden="true" className="size-4" />{t("register")}
                                    </Link>
                                </>}
                            </div>
                        )}
                    </div>
                    <button
                        aria-controls="primary-navigation"
                        aria-expanded={menuOpen}
                        aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
                        className="inline-flex size-10 items-center justify-center rounded-md text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] dark:text-zinc-200 dark:hover:bg-zinc-800 lg:hidden"
                        onClick={() => setMenuOpen((open) => !open)}
                        type="button"
                    >
                        {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
                    </button>
                </div>

                <div
                    className={`${menuOpen ? "flex" : "hidden"} w-full flex-col gap-1 pt-3 lg:order-2 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-5 lg:pt-0`}
                    id="primary-navigation"
                >
                    {links.map(({ label, href, icon: Icon }) => (
                        <Link
                            className="flex items-center gap-2 rounded-md border-b border-zinc-100 px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-[#059669] dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 lg:border-0 lg:px-0 lg:py-1 lg:hover:bg-transparent"
                            href={href}
                            key={href}
                            onClick={() => setMenuOpen(false)}
                        >
                            <Icon aria-hidden="true" className="size-4 gap-2" />
                            <span>{t(label)}</span>
                        </Link>
                    ))}
                    {status === "authenticated" && <>
                        <Link
                            className="flex items-center relative gap-2 rounded-md border-b border-zinc-100 px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-[#059669] dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 lg:border-0 lg:px-0 lg:py-1 lg:hover:bg-transparent "
                            href={'/cart'}
                            key={'/cart'}
                            onClick={() => setMenuOpen(false)}
                        >
                            {/* <Icon aria-hidden="true" className="size-4 gap-2" /> */}
                            {count > 0 &&
                                <span className=" bg-emerald-600 text-white absolute px-1 min-w-5 min-h-3  flex items-center justify-center -left-3 -top-2 rounded-full">{cartData?.payload.numOfCartItems}</span>
                            }
                            <ShoppingCart className="size-4 gap-2  " />
                            <span>Cart</span>
                        </Link>
                    </>}
                    <div className="mt-2 grid gap-1 border-t border-zinc-200 pt-2 dark:border-zinc-800 lg:hidden">
                        <button
                            aria-label={locale === "en" ? t("switchToArabic") : t("switchToEnglish")}
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-start text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-[#059669] dark:text-zinc-300 dark:hover:bg-zinc-900"
                            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
                            type="button"
                        >
                            <Languages aria-hidden="true" className="size-4" />
                            {locale === "en" ? "عربي" : "EN"}
                        </button>
                        <div className="border-t border-zinc-200 pt-1 dark:border-zinc-800">
                            <button
                                aria-controls="mobile-account-menu"
                                aria-expanded={accountMenuOpen}
                                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-start text-sm font-semibold transition-colors ${status === "authenticated"
                                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                                    : "text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900"
                                    }`}
                                onClick={() => setAccountMenuOpen((open) => !open)}
                                type="button"
                            >
                                <span className="flex items-center gap-2">
                                    <UserRound aria-hidden="true" className="size-4 " />{t("account")}
                                </span>
                                <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${accountMenuOpen ? "rotate-180" : ""}`} />
                            </button>
                            {accountMenuOpen && (
                                <div className="grid gap-1 ps-6 pt-1" id="mobile-account-menu">
                                    {status === "authenticated" ? <>
                                        <h4 className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 ">Welcome <span className="underline font-bold text-emerald-600">{data.user.name}</span></h4>
                                        <div aria-hidden="true" className="my-1 border-t border-zinc-200 dark:border-zinc-700" />
                                        <button
                                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-start text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 cursor-pointer"
                                            onClick={() => { setMenuOpen(false); setAccountMenuOpen(false); handleLogOut() }}
                                            type="button"
                                        >
                                            <LogOut aria-hidden="true" className="size-4" />{t("logout")}
                                        </button>
                                    </> : <>
                                        <Link
                                            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-[#059669] dark:text-zinc-300 dark:hover:bg-zinc-900"
                                            href="/login"
                                            onClick={() => { setMenuOpen(false); setAccountMenuOpen(false); }}
                                        >
                                            <LogIn aria-hidden="true" className="size-4" />{t("login")}
                                        </Link>
                                        <Link
                                            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-[#059669] dark:text-zinc-300 dark:hover:bg-zinc-900"
                                            href="/register"
                                            onClick={() => { setMenuOpen(false); setAccountMenuOpen(false); }}
                                        >
                                            <UserPlus aria-hidden="true" className="size-4" />{t("register")}
                                        </Link>
                                    </>}

                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}





