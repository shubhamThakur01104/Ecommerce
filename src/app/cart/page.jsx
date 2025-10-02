"use client"

import Navbar from '@/components/Layout/Navbar.jsx'
import React, { useEffect, useState } from 'react'
import '@mantine/core/styles.css';
import Footer from '@/components/Layout/Footer.jsx';
import Features from '@/components/UI/Features.jsx';
import { Box, Divider, Flex, Pagination, Stack, Text, Title } from '@mantine/core';
import CartProducts from '@/components/Cart/CartProducts.jsx';
import ButtonComponent from '@/components/UI/Button.jsx';
import { useInView } from 'react-intersection-observer';
import { FaRegBell } from "react-icons/fa";
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';

const page = () => {
    const cartItems = useSelector((state) => state.cart.items);
    const totalQuantity = useSelector((state) => state.cart.totalQuantity);
    const totalPrice = useSelector((state) => state.cart.totalPrice);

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

    const [page, setPage] = useState(1);
    const productPerPage = 4
    const [perPageProduct, setPerPageProduct] = useState([])
    const [startIndex, setStartIndex] = useState()
    const [lastIndex, setLastIndex] = useState()
    const router = useRouter();
    const handleClick = () => {
        router.push('/shop');
    };

    useEffect(() => {
        let newLastPageIndex = productPerPage * page
        let newStartPageIndex = newLastPageIndex - productPerPage

        setLastIndex(newLastPageIndex)
        setStartIndex(newStartPageIndex)

        setPerPageProduct(cartItems.slice(newStartPageIndex, newLastPageIndex))
    }, [page, cartItems])

    return (
        <>
            <Navbar content={content} isDarkNav={false} />
            <Title order={1} ff={"Unbounded"} p={"5rem 5.3rem"}>Cart</Title>
            {
                cartItems.length <= 0 ?
                    <Stack w={"100%"} p={"0 5.3rem 5rem"} gap={"xl"}>
                        <Flex bg={"#F0F1F3"} align={"center"} gap={"md"} p={"md"} style={{
                            borderRadius: "5px"
                        }}>
                            <FaRegBell />
                            <Text>Your cart is currently empty.</Text>
                        </Flex>
                        <Box mt={"5rem"}>
                            <ButtonComponent data={"Return to shop"} height={"4rem"} size={"xl"} onClick={handleClick} />
                        </Box>

                    </Stack>
                    :
                    (
                        <Flex w={"100%"} px={"5.3rem"} mb={"5rem"} justify={"space-between"} align={"flex-start"}>
                            <Stack w={"65%"} gap={"md"} pos={"relative"} >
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
                                    perPageProduct.map((ele, index) => (
                                        <CartProducts data={ele} key={ele.id} />
                                    ))
                                }

                                {cartItems.length > productPerPage && (
                                    <Flex
                                        w={"100%"}
                                        align="center"
                                        justify="center"
                                        mt="md"
                                        style={{
                                            position: "relative",
                                            bottom: "0",
                                            left: "0",
                                            transform: "none",
                                            marginTop: "2rem",
                                        }}
                                    >
                                        <Pagination
                                            color='orange'
                                            total={Math.ceil(cartItems.length / productPerPage)}
                                            value={page}
                                            onChange={setPage}
                                            mt="md"
                                        />
                                    </Flex>
                                )}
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
                                        {totalQuantity}
                                    </Text>
                                </Flex>
                                <Divider variant={"dashed"} />
                                <Flex justify={"space-between"} align={"center"}>
                                    <Text>
                                        Total :
                                    </Text>
                                    <Text>
                                        ${totalPrice.toFixed(2)}
                                    </Text>
                                </Flex>
                                <Divider variant={"dashed"} />
                                <Flex align={"center"} justify={"center"}>
                                    <Link href={"/checkout"}>
                                        <ButtonComponent data={"Proceed To Checkout"} textColor={"white"} />
                                    </Link>
                                </Flex>
                            </Stack>
                        </Flex>
                    )
            }
            <Features />
            <Footer />
        </>
    )
}

export default page