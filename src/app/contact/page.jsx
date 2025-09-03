
"use client";

import Features from '@/components/Features';
import Footer from '@/components/Footer';
import Form from '@/components/Form';
import Navbar from '@/components/Navbar';
import ContactDescription from '@/sections/ContactDescription';
import ContactSection from '@/sections/ContactSection';
import ImageDisplay from '@/sections/ImageDisplay';
import '@mantine/core/styles.css';
import React from 'react';
const contactUsBg = "/ContactUsBackgroundImage.avif"

const Contact = () => {
    const content = {
        height: "60vh",
        bg: contactUsBg,
        path: "contact",
        link: "Contact Us",
        isImg: "true"
    }
    return (
        <>
            <Navbar content={content} isDarkNav={true} />
            <ContactSection />
            <Form />
            <ContactDescription />
            <ImageDisplay />
            <Features />
            <Footer />
        </>
    );
};

export default Contact;
