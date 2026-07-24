'use client'

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";


import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import banner1 from '@/app/asster/banner1.jpg'
import banner2 from '@/app/asster/banner2.jpg'
import banner3 from '@/app/asster/banner3.jpg'


const Banner = () => {
    const banners = [banner1, banner2, banner3];
    return (
        <div>
            <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                loop={true}
                // className="h-[500px]"
            >

                {banners.map((image, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative hero min-h-screen">
                            <Image
                                src={image}
                                alt='banner'
                                fill
                                className="object-cover"
                                priority={index === 0}
                            />

                            <div className="hero-overlay"></div>
                            <div className="hero-content text-neutral-content text-center">
                                <div className="max-w-md">
                                    <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
                                    <p className="mb-5">
                                        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                                        quasi. In deleniti eaque aut repudiandae et a id nisi.
                                    </p>
                                    <button className="btn btn-primary">Get Started</button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
};

export default Banner;