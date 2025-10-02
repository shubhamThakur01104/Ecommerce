"use client";

import Features from '@/components/UI/Features.jsx';
import Footer from '@/components/Layout/Footer.jsx';
import Form from '@/components/UI/Form.jsx';
import Navbar from '@/components/Layout/Navbar.jsx';
import ContactDescription from '@/components/Sections/ContactDescription.jsx';
import ContactSection from '@/components/Sections/ContactSection.jsx';
import ImageDisplay from '@/components/Sections/ImageDisplay.jsx';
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