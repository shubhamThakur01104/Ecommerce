"use client"

import Navbar from '@/components/Navbar'
import React from 'react'
import '@mantine/core/styles.css'
import DisplayProducts from '@/components/DisplayProducts'
import Features from '@/components/Features'
import Footer from '@/components/Footer'
const subCategoryBg = "/Perfume9.jpg"


const page = () => {
    const content = {
        height: "60vh",
        link: "Shop",
        path: "Shop",
        bg: subCategoryBg,
        isImg: true
    }
    return (
        <>
            <Navbar subCategory={"Belts"} content={content} isDarkNav={"false"} />
            <DisplayProducts />
            <Features />
            <Footer />
        </>
    )
}

export default page