"use client"

import DisplayProducts from '@/components/DisplayProducts';
import Features from '@/components/Features';
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import '@mantine/core/styles.css';
import React from 'react'
const shopBg = "/ShopBg.jpg"

const page = () => {
    const content = {
        height: "100vh",
        link: "Shop",
        path: "shop",
        bg: shopBg,
        isImg: true
    }
    return (
        <>
            <Navbar content={content} isDarkNav={true} />
            <DisplayProducts />
            <Features />
            <Footer />
        </>
    )
}

export default page