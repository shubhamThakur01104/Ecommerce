"use client";

import Features from '@/components/Features';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import AboutUs from '@/sections/AboutUs';
import ImageDisplay from '@/sections/ImageDisplay';
import MakingProcess from '@/sections/MakingProcess';
import '@mantine/core/styles.css';
import React from 'react';
const aboutUsBg = "/AboutUsBG.jpg"
const page = () => {
    const content = {
        height: "60vh",
        link: "About Us",
        path: "aboutUs",
        bg: aboutUsBg,
        isImg:true
    }
    return (
        <>
            <Navbar content={content} isDarkNav={"false"} />
            <AboutUs />
            <MakingProcess />
            <ImageDisplay />
            <Features />
            <Footer />
        </>
    )
}

export default page