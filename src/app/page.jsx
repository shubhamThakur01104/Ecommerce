"use client";

import { Stack } from "@mantine/core";
import Navbar from "@/components/Layout/Navbar.jsx"
import '@mantine/core/styles.css';
import HeroSection from "@/components/Sections/HeroSection.jsx";
import Footer from "@/components/Layout/Footer.jsx";
import FeaturedProducts from "@/components/Sections/FeaturedProducts.jsx";
import Features from "@/components/UI/Features.jsx";
import FutureProducts from "@/components/Sections/FutureProducts.jsx";

export default function Home() {
  const content = {
    height: "auto",
    color: "black",
  }
  return (
    <>
      <Stack gap={0}>
        <Navbar content={content} isDarkNav={true} />
        <HeroSection />
        <FeaturedProducts />
        <FutureProducts />
        <Features />
        <Footer />
      </Stack>
    </>
  );
}