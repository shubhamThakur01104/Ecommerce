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


const bag1 = "/Bag7.jpg"
const bag2 = "/Bag11.jpeg"
const bag3 = "/Bag9.jpg"
const bag4 = "/Bag10.jpeg"
const bag5 = "/Bag8.jpg"

const images = [
    bag1, bag2, bag3, bag4, bag5
]

export default function ImageSlider() {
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
                    images.map((ele, index) => (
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
