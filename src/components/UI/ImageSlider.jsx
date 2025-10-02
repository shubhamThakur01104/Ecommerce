import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import '@/styles/slider.module.css';

import { Navigation } from 'swiper/modules';
import { Image, Box } from '@mantine/core';
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

export default function ImageSlider({ images = [] }) {
    // Use passed images or fallback to default images
    const sliderImages = images.length > 0 ? images : [
        "/Bag7.jpg",
        "/Bag11.jpeg",
        "/Bag9.jpg",
        "/Bag10.jpeg",
        "/Bag8.jpg"
    ];

    return (
        <Box pos={"relative"} className='container' h={"fit-content"}>
            <Swiper
                slidesPerView={1}
                spaceBetween={30}
                loop={true}
                modules={[Navigation]}
                navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev",
                }}
                className="mySwiper"
                style={{
                    width: "100%",
                    height: "75vh",
                    overflow: "hidden",
                }}
            >
                {
                    sliderImages.map((ele, index) => (
                        <SwiperSlide key={index}>
                            <Image src={ele} w={"100%"} h={"100%"} style={{
                                backgroundPosition: "center",
                                backgroundSize: "cover",
                                position:"fixed"
                            }} />
                        </SwiperSlide>
                    ))
                }
            </Swiper>
            <div className='custom-prev'> <FaArrowLeft size={20} /> </div>
            <div className='custom-next'> <FaArrowRight size={20} /> </div>
        </Box>
    );
}