"use client"

import Navbar from '@/components/Navbar'
import React from 'react'
import '@mantine/core/styles.css';
import Footer from '@/components/Footer';
import Features from '@/components/Features';
import { Box, Divider, Flex, Stack, Text, Title } from '@mantine/core';
import CartProducts from '@/components/CartProducts';
import ButtonComponent from '@/components/Button';
import { useInView } from 'react-intersection-observer';
import { FaRegBell } from "react-icons/fa";
const img1 = '/Perfume6.jpg'



const page = () => {
    const data = [
        {
            name: "Versace Eros Eau de Parfum",
            price: "₹7250",
            img: img1
        },
        {
            name: "Versace Eros Eau de Parfum",
            price: "₹7250",
            img: img1
        },
        {
            name: "Versace Eros Eau de Parfum",
            price: "₹7250",
            img: img1
        },
        {
            name: "Versace Eros Eau de Parfum",
            price: "₹7250",
            img: img1
        },
    ]

    const { ref, inView, entry } = useInView(
        {
            threshold: 0.2,
            triggerOnce: false
        }
    );

    const content = {
        color: "white",
        height: "fit-content",
        fontColor: "black",
        productDescription: true
    }

    const commonStyle = {
        fontWeight: "600",
        fontSize: "1.05rem"
    }
    return (
        <>
            <Navbar content={content} isDarkNav={false} />
            <Title order={1} ff={"Unbounded"} p={"5rem 5.3rem"}>Cart</Title>
            {
                data.length <= 0 ? <Stack w={"100%"} p={"0 5.3rem 5rem"} gap={"xl"}>
                    <Flex bg={"#F0F1F3"} align={"center"} gap={"md"} p={"md"} style={{
                        borderRadius: "5px"
                    }}>
                        <FaRegBell />
                        <Text>Your cart is currently empty.</Text>
                    </Flex>
                    <ButtonComponent data={"Return to shop"} height={"4rem"} size={"xl"} />
                </Stack>
                    :
                    (<Flex w={"100%"} px={"5.3rem"} mb={"5rem"} justify={"space-between"} align={"flex-start"}>
                        <Stack w={"65%"} gap={"md"}>
                            <Flex justify={"space-between"} align={"center"}>
                                <Text style={commonStyle} w={"55%"}>
                                    Product
                                </Text>
                                <Flex gap={"5rem"}>
                                    <Text style={commonStyle}>Quantity</Text>
                                    <Text style={commonStyle}>Subtotal</Text>
                                </Flex>
                                <Flex w={"5%"}>

                                </Flex>
                            </Flex>

                            <Divider size={"sm"} my={"xs"} />
                            {
                                data.map((ele, index) => (
                                    <CartProducts data={ele} key={index} />
                                ))
                            }

                        </Stack>
                        <Stack w={"30%"} h={"60vh"} p={"xl"} gap={"xl"} style={{
                            border: "1px solid #DEE2E6",
                            position: inView ? "static" : "sticky",
                            top: "2rem"
                        }}>
                            <Title order={4} ff={"Unbounded"} fw={"600"}>Cart Totals</Title>
                            <Divider variant={"solid"} />

                            <Flex justify={"space-between"} align={"center"}>
                                <Text>
                                    Total Items :
                                </Text>
                                <Text>
                                    4
                                </Text>
                            </Flex>
                            <Divider variant={"dashed"} />
                            <Flex justify={"space-between"} align={"center"}>
                                <Text>
                                    Total :
                                </Text>
                                <Text>
                                    ₹7250
                                </Text>
                            </Flex>
                            <Divider variant={"dashed"} />
                            <Flex align={"center"} justify={"center"}>
                                <ButtonComponent data={"Proceed To Checkout"} textColor={"white"} />
                            </Flex>
                        </Stack>
                    </Flex>)
            }
            <Features ref={ref} />
            <Footer />
        </>
    )
}

export default page