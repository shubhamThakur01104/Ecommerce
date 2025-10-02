"use client";

import Navbar from "@/components/Layout/Navbar.jsx";
import React from "react";
import "@mantine/core/styles.css";
import DisplayProducts from "@/components/Product/DisplayProducts.jsx";
import Features from "@/components/UI/Features.jsx";
import Footer from "@/components/Layout/Footer.jsx";
import { useParams } from "next/navigation";

const subCategoryBg = "/Perfume9.jpg";

const Page = () => {
    const params = useParams();
    console.log("SubCategory:", params?.subCategory);

    const content = {
        height: "60vh",
        link: "Shop",
        path: "Shop",
        bg: subCategoryBg,
        isImg: true,
        subCategory: true
    };

    return (
        <>
            <Navbar subCategory={params?.subCategory} content={content} isDarkNav={true} />
            <DisplayProducts />
            <Features />
            <Footer />
        </>
    );
};

export default Page;
