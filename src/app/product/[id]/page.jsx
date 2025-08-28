import Navbar from '@/components/Navbar'
import '@mantine/core/styles.css';
import React from 'react'

const page = () => {
    const content = {
        color: "white",
        height: "fit-content",
        fontColor: "black",
        productDescription: true
    }
    return (
        <>
            <Navbar content={content} />
        </>
    )
}

export default page