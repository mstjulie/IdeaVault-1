'use client'

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination,} from "swiper/modules";


import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import banner1 from "@/app/assets/banner1.jpg"
import banner2 from '@/app/assets/banner2.jpg'
import banner3 from '@/app/assets/banner3.jpg'


const Banner = () => {
    const banners = [banner1, banner2, banner3];
    return (
        <div className="relative h-[600px] w-full mt-4 z-0">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000 }}
                loop={true}
                className="h-full z-0"
            >

                {banners.map((image, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative hero h-200">
                            <Image
                                src={image}
                                alt='banner'
                                fill
                                className="object-cover"
                                priority={index === 0}
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center text-center text-white">
                <div className="max-w-md">
                    <h1 className="mb-5 text-4xl font-bold text-[#4B2E2B]">Share Your Vision With The World</h1>
                    <p className="mb-5 text-[#8C5A3C]">
                        Every successful startup begins with a single idea. Publish your concepts, collaborate with others, and transform inspiration into innovation.
                    </p>
                    <button className="btn bg-[#FFF8F0] text-[#4B2E2B] pointer-events-auto ">Explore Ideas</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;