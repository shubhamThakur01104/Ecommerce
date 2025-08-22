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
    const content = {}
    return (
        <>
            <Navbar link="About Us" bg={aboutUsBg} path="#aboutUs" content={content} />
            <AboutUs />
            <MakingProcess />
            <ImageDisplay />
            <Features />
            <Footer />
        </>
    )
}

export default page