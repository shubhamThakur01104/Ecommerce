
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
    return (
        <>
            <Navbar link="Contact Us" bg={contactUsBg} path="#contact" />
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
