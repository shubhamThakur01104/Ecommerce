"use client";

import Features from '@/components/UI/Features.jsx';
import Footer from '@/components/Layout/Footer.jsx';
import Navbar from '@/components/Layout/Navbar.jsx';
import AboutUs from '@/components/Sections/AboutUs.jsx';
import ImageDisplay from '@/components/Sections/ImageDisplay.jsx';
import MakingProcess from '@/components/Sections/MakingProcess.jsx';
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