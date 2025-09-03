"use client"

import Navbar from '@/components/Navbar'
import { Box, Image, Modal, Flex, Text, Stack, Title, Button, Divider } from '@mantine/core';
import '@mantine/core/styles.css';
import React, { useState } from 'react'
import { useDisclosure } from '@mantine/hooks';
import { MdOutlineZoomIn } from "react-icons/md";
import ButtonComponent from '@/components/Button';
import IncreaseDecrease from '@/utils/IncreaseDecrease';
import { FaRegHeart } from "react-icons/fa";
import { FaCircleCheck } from "react-icons/fa6";

import styles from "@/styles/button.module.css"
import Footer from '@/components/Footer';
import Features from '@/components/Features';
import ProductCard from '@/components/ProductCard';



const paymentImg1 = "/Payment1.png"
const paymentImg2 = "/Payment2.png"
const paymentImg3 = "/Payment3.png"
const paymentImg4 = "/Payment4.png"
const img = "/Perfume8.jpg"

const product = {
    title: "Dior Sauvage Eau de Parfum",
    price: "₹8,499",
    description: `Dior Sauvage Eau de Parfum is a fresh yet powerful fragrance with citrusy bergamot at the top and spicy pepper notes that bring energy and intensity.

It settles into warm amberwood and smooth vanilla, making it versatile for both everyday wear and special occasions.`
};

const speciality = [
    " Premium Quality",
    "Worldwide Shipping",
    "Money Back Guarantee"
]

const paymentLogo = [
    paymentImg1, paymentImg2, paymentImg3, paymentImg4
]

const page = ({ category }) => {
    const content = {
        color: "white",
        height: "fit-content",
        fontColor: "black",
        productDescription: true
    }
    const [opened, { open, close }] = useDisclosure(false);
    const [zoom, setZoom] = useState(false)

    return (
        <>
            <Navbar content={content} isDarkNav={false} />
            {/* Image display */}
            <Stack px={"5.3rem"} gap={"xl"}
                bg={"white"} c={"black"}
            >
                <Flex w={"100%"} h={"100vh"} align={"center"} justify={"center"}>
                    <Modal
                        opened={opened}
                        onClose={close}
                        closeOnClickOutside
                        fullScreen
                        withCloseButton={false}
                        radius={0}
                        centered
                        transitionProps={{ transition: 'fade', duration: 200 }}
                        styles={{
                            body: { padding: 0, },
                            content: { padding: 0, overflow: "hidden" },
                        }}
                    >
                        <Flex align={"center"} justify={"center"} w={"100%"} h={"100vh"}>
                            <Flex pos={"absolute"} top={20} right={20} align={"center"} gap={"md"} w={"fit-content"} 
                            >
                                {
                                    !zoom &&
                                    <>
                                        <MdOutlineZoomIn color='black' size={"1.4rem"} fontWeight={"500"} onClick={() => setZoom(!zoom)} />
                                        <Text size={"1.5rem"} onClick={close} style={{
                                            cursor: "pointer",
                                            color:"black"
                                        }}> ✖</Text>
                                    </>
                                }
                            </Flex>

                            <Image src={img} onClick={() => setZoom(!zoom)} style={{
                                width: zoom ? "100%" : "70%",
                                cursor: zoom ? "zoom-out" : "zoom-in"
                            }} />
                        </Flex>

                    </Modal>
                    <Image w={"100%"} h={"80vh"} src={img} onClick={open} style={{
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        borderRadius: "15px",
                        cursor: "zoom-in"
                    }} />
                </Flex>

                {/*  Product Description  */}
                <Flex
                    style={{
                        border: "1px solid gray",
                        height: "80vh",
                        borderRadius: "15px",
                        width: "100%",
                    }}
                >
                    {/* Left section */}
                    <Stack w="55%" p="xl" gap="xl" >
                        <Title order={3} ff="Unbounded">{product.title}</Title>
                        <Text size="1.2rem" fw={700}>{product.price}</Text>
                        <Text style={{ whiteSpace: "pre-line" }}>{product.description}</Text>

                        <Flex gap="md">
                            <IncreaseDecrease />
                            <ButtonComponent data="Add To Cart" width />
                        </Flex>
                    </Stack>

                    {/* Vertical divider */}
                    <Divider size="xs" orientation="vertical" />

                    {/* Right section */}
                    <Stack w="45%" p="xl" gap="xl">
                        <Button w="fit-content" variant="outline"
                            className={styles.buttonStyle}
                        >
                            <Flex align="center" gap="md" className={styles.buttonText}>
                                <FaRegHeart />
                                Wishlist
                            </Flex>
                        </Button>

                        <Divider size="xs" />

                        <Flex gap="xs">
                            <Text ff="Unbounded" fw={400}>CATEGORY</Text>
                            <Text>:</Text>
                            <Text ff="Unbounded" c="gray">
                                {category ? category : "PERFUME"}
                            </Text>
                        </Flex>

                        <Divider size="xs" />

                        <Stack>
                            {speciality.map((ele, index) => (
                                <Flex key={index} align="center" gap="md">
                                    <FaCircleCheck color="darkred" size={20} />
                                    <Text c="#303030">{ele}</Text>
                                </Flex>
                            ))}
                        </Stack>

                        <Divider size="xs" />

                        <Stack style={{
                            border: "1px dotted grey",
                            width: "100%",
                            height: "100px",
                            position: "relative",
                        }}>
                            <Box p={"md"} style={{
                                position: "absolute",
                                top: "-30%",
                                left: "50%",
                                transform: "translate(-50%)",
                                backgroundColor: "white",
                                width: "fit-content",
                                height: "fit-content",
                                zIndex: "9"
                            }}>Guaranteed Safe Checkout</Box>

                            <Flex justify={"center"} style={{
                                zIndex: "999",
                            }}>
                                {
                                    paymentLogo.map((ele, index) => (
                                        <Image src={ele} key={index} w={"80px "} mt={"md"} />
                                    ))
                                }
                            </Flex>
                        </Stack>
                    </Stack>
                </Flex>


                <Stack gap={"xl"} w={"100%"} my={"xl"}>
                    <Title order={3} fw={"700"} ff={"Unbounded"}>Related Products</Title>
                    <Flex justify={"space-between"}>
                        <ProductCard />
                        <ProductCard />
                        <ProductCard />
                        <ProductCard />
                    </Flex>
                </Stack>
            </Stack>
            <Features />
            <Footer />
        </>
    )
}

export default page