"use client"

import DisplayProducts from '@/components/Product/DisplayProducts.jsx';
import Features from '@/components/UI/Features.jsx';
import Footer from '@/components/Layout/Footer.jsx'
import Navbar from '@/components/Layout/Navbar.jsx'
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