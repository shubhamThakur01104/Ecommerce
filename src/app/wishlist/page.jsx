"use client"

import Navbar from '@/components/Layout/Navbar.jsx'
import React, { useEffect, useState } from 'react'
import '@mantine/core/styles.css';
import Footer from '@/components/Layout/Footer.jsx';
import Features from '@/components/UI/Features.jsx';
import { Box, Divider, Flex, Pagination, Stack, Text, Title } from '@mantine/core';
import WishlistProducts from '@/components/Wishlist/WishlistProducts.jsx';
import ButtonComponent from '@/components/UI/Button.jsx';
import { FaRegBell } from "react-icons/fa";
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';

const WishlistPage = () => {
    const favoriteItems = useSelector((state) => state.favorites.items);
    const router = useRouter();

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
    const handleClick = () => {
        router.push('/shop');
    };

    useEffect(() => {
        let newLastPageIndex = productPerPage * page
        let newStartPageIndex = newLastPageIndex - productPerPage

        setLastIndex(newLastPageIndex)
        setStartIndex(newStartPageIndex)

        setPerPageProduct(favoriteItems.slice(newStartPageIndex, newLastPageIndex))
    }, [page, favoriteItems])

    return (
        <>
            <Navbar content={content} isDarkNav={false} />
            <Title order={1} ff={"Unbounded"} p={"5rem 5.3rem"}>Wishlist</Title>
            {
                favoriteItems.length <= 0 ?
                    <Stack w={"100%"} p={"0 5.3rem 5rem"} gap={"xl"}>
                        <Flex bg={"#F0F1F3"} align={"center"} gap={"md"} p={"md"} style={{
                            borderRadius: "5px"
                        }}>
                            <FaRegBell />
                            <Text>Your wishlist is currently empty.</Text>
                        </Flex>
                        <Box mt={"5rem"}>
                            <ButtonComponent data={"Return to shop"} height={"4rem"} size={"xl"} onClick={handleClick} />
                        </Box>
                    </Stack>
                    :
                    (
                        <Flex w={"100%"} px={"5.3rem"} mb={"5rem"} justify={"center"} align={"flex-start"}>
                            <Stack w={"100%"} gap={"md"} pos={"relative"} >
                                <Flex justify={"space-between"} align={"center"} py={"md"} px={"md"}>
                                    <Text style={commonStyle} w={"50%"}>
                                        Product
                                    </Text>
                                    <Text style={commonStyle} w={"20%"} ta={"center"}>
                                        Price
                                    </Text>
                                    <Text style={commonStyle} w={"30%"} ta={"right"} pr={"xl"}>

                                    </Text>
                                </Flex>

                                <Divider size={"sm"} my={"xs"} />
                                {
                                    perPageProduct.map((ele, index) => (
                                        <WishlistProducts data={ele} key={ele.id} />
                                    ))
                                }

                                {favoriteItems.length > productPerPage && (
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
                                            total={Math.ceil(favoriteItems.length / productPerPage)}
                                            value={page}
                                            onChange={setPage}
                                            mt="md"
                                        />
                                    </Flex>
                                )}
                            </Stack>
                        </Flex>
                    )
            }
            <Features />
            <Footer />
        </>
    )
}

export default WishlistPage;