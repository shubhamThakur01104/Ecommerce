"use client";

import { Stack } from "@mantine/core";
import Navbar from "@/components/Navbar"
import '@mantine/core/styles.css';
import HeroSection from "@/sections/HeroSection";
import Footer from "@/components/Footer";
import FeaturedProducts from "@/sections/FeaturedProducts";
import Features from "@/components/Features";
import FutureProducts from "@/sections/FutureProducts";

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
