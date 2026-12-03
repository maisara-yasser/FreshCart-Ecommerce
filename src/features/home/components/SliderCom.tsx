'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import img from '@/assets/sliderImage.png'
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { usePreferences } from '@/providers/PreferencesProvider';

export default function Slider() {
    const swiperRef = useRef<SwiperType | null>(null);
    const { locale, t } = usePreferences();
    const overlayDirection = locale === 'ar' ? 'bg-linear-to-l' : 'bg-linear-to-r';

    useEffect(() => {
        swiperRef.current?.changeLanguageDirection(locale === 'ar' ? 'rtl' : 'ltr');
    }, [locale]);

    return (
        <div className="w-full ">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={30}
                slidesPerView={1}
                // navigation
                onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                }}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={true}
                className="mySwiper  overflow-hidden shadow-lg"
            >
                <SwiperSlide className="bg-green-500 text-white text-center text-2xl relative">
                    <div className={`absolute start-0 top-0 z-10 h-100 w-full ${overlayDirection} from-[#00C950E5] to-[#05DF7280] dark:from-zinc-950/90 dark:via-emerald-950/75 dark:to-zinc-950/50`}></div>
                    <Image src={img} alt={t('heroSliderImageAlt')} className='h-100 w-full object-cover' />
                    <div className='absolute inset-0 z-20 mx-auto flex h-100 w-full max-w-7xl flex-col items-start justify-center px-6 text-start md:px-16'>
                        <h2 className='mb-4 max-w-96 text-3xl font-bold'>{t('heroFreshProductsTitle')}</h2>
                        <p className='mb-4 text-[16px]'>{t('heroFreshProductsDescription')}</p>
                        <div className='flex gap-3'>
                            <button className='bg-white text-[#00c950] text-[16px] px-6 py-2 rounded-md  hover:scale-105 transition-transform duration-300'>
                                {t('heroShopNow')}
                            </button>
                            <button className='bg-transparent text-[16px] px-6 py-2 rounded-md border-2 hover:scale-105 transition-transform duration-300'>
                                {t('heroViewDeals')}
                            </button>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="bg-green-500 text-white text-center text-2xl relative">
                    <div className={`absolute start-0 top-0 z-10 h-100 w-full ${overlayDirection} from-[#00C950E5] to-[#05DF7280] dark:from-zinc-950/90 dark:via-emerald-950/75 dark:to-zinc-950/50`}></div>
                    <Image src={img} alt={t('heroSliderImageAlt')} className='h-100 w-full object-cover' />
                    <div className='absolute inset-0 z-20 mx-auto flex h-100 w-full max-w-7xl flex-col items-start justify-center px-6 text-start md:px-16'>
                        <h2 className='mb-4 max-w-96 text-3xl font-bold'>{t('heroQualityTitle')}</h2>
                        <p className='mb-4 text-[16px]'>{t('heroQualityDescription')}</p>
                        <div className='flex gap-3'>
                            <button className='bg-white text-[#2b7fff] text-[16px] px-6 py-2 rounded-md  hover:scale-105 transition-transform duration-300'>
                                {t('heroShopNow')}
                            </button>
                            <button className='bg-transparent text-[16px] px-6 py-2 rounded-md border-2 hover:scale-105 transition-transform duration-300'>
                                {t('heroLearnMore')}
                            </button>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="bg-green-500 text-white text-center text-2xl relative">
                    <div className={`absolute inset-s-0 top-0 z-10 h-100 w-full ${overlayDirection} from-[#00C950E5] to-[#05DF7280] dark:from-zinc-950/90 dark:via-emerald-950/75 dark:to-zinc-950/50`}></div>
                    <Image src={img} alt={t('heroSliderImageAlt')} className='h-100 w-full object-cover' />
                    <div className='absolute inset-0 z-20 mx-auto flex h-100 w-full max-w-7xl flex-col items-start justify-center px-6 text-start md:px-16'>
                        <h2 className='mb-4 max-w-96 text-3xl font-bold'>{t('heroDeliveryTitle')}</h2>
                        <p className='mb-4 text-[16px]'>{t('heroDeliveryDescription')}</p>
                        <div className='flex gap-3'>
                            <button className='bg-white text-[#ad46ff] text-[16px] px-6 py-2 rounded-md  hover:scale-105 transition-transform duration-300'>
                                {t('heroOrderNow')}
                            </button>
                            <button className='bg-transparent text-[16px] px-6 py-2 rounded-md border-2 hover:scale-105 transition-transform duration-300'>
                                {t('heroDeliveryInfo')}
                            </button>
                        </div>
                    </div>
                </SwiperSlide>
                <div className="hidden md:flex absolute z-20 top-50 left-2 right-2 -translate-y-1/2 flex justify-between items-center gap-4 mt-4">
                    <button
                        aria-label={t('previousSlide')}
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="px-3 py-3 bg-white text-[#19bb57] rounded-full hover:text-[#0f9d45] hover:scale-105 transition-transform duration-300"
                    >
                        {locale === 'ar' ? <ChevronRight aria-hidden="true" /> : <ChevronLeft aria-hidden="true" />}
                    </button>

                    {/* حاوية النقاط المخصصة */}
                    <div className="custom-pagination flex gap-2 items-center"></div>

                    <button
                        aria-label={t('nextSlide')}
                        onClick={() => swiperRef.current?.slideNext()}
                        className="px-3 py-3 bg-white text-[#19bb57] rounded-full hover:text-[#0f9d45] hover:scale-105 transition-transform duration-300"
                    >
                        {locale === 'ar' ? <ChevronLeft aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}
                    </button>
                </div>
            </Swiper>
        </div>
    );
}
