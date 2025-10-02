"use client"
import React, { useState, useEffect } from 'react'
import styles from "@/styles/image.module.css"
import wishlistStyles from "@/styles/wishlist.module.css"
import { Box, Flex, Tooltip, Modal, Image, Stack, Title, Text, Button } from "@mantine/core";
import { useDisclosure } from '@mantine/hooks';
import ImageSlider from '@/components/UI/ImageSlider.jsx';
import ButtonComponent from '@/components/UI/Button.jsx';
import { ImCross } from "react-icons/im";
import IncreaseDecrease from '@/utils/IncreaseDecrease.jsx';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice.js';
import { addToFavorites, removeFromFavorites } from '@/store/slices/favoritesSlice.js';
import { FaRegHeart, FaHeart } from "react-icons/fa";

const productInfo = ({ icon, label, onClick, productData }) => {
    const [opened, { open, close }] = useDisclosure(false);
    const router = useRouter();
    const dispatch = useDispatch();
    const [quantity, setQuantity] = useState(1);

    const clickWorking = () => {
        if (label === "Quick view") {
            open()
        } else if (label === "Add to cart" && onClick) {
            onClick();
        }
    }

    // Handle the "Add To Cart" button click in the modal
    const handleModalAddToCart = () => {
        if (productData) {
            // Format product data to match cartSlice expectations
            const productToAdd = {
                id: productData.id,
                name: productData.title || productData.name,
                title: productData.title || productData.name,
                price: productData.price,
                images: productData.images,
                inStock: productData.inStock !== undefined ? productData.inStock : true,
                category: productData.category || "Uncategorized"
            };
            dispatch(addToCart(productToAdd));
            close();
            router.push('/cart');
        }
    }

    // Handle quantity change
    const handleQuantityChange = (newQuantity) => {
        setQuantity(newQuantity);
    };

    return (
        <>
            <Modal opened={opened} onClose={close} size={"75%"} withCloseButton={false} centered styles={{
                body: {
                    padding: 0
                },
            }}>
                <Flex w={"100%"} h={"75vh"}>
                    {/* Left side - Image slider */}
                    <Box w={"50%"} >
                        {/* Pass product images to ImageSlider */}
                        <ImageSlider images={productData?.images || []} />
                    </Box>

                    {/* Right side - Product details */}
                    <Stack w={"50%"} justify={"space-around"} bg={"white"} style={{
                        zIndex: "999",
                        padding: "1.5rem",
                    }}>
                        <Flex pos={"relative"}>
                            <Title order={3} ff={"Unbounded"} c={"black"}>
                                {productData?.title || "Product Title"}
                            </Title>

                            <Box w={"fit-content"} h={"fit-content"} mt={"md"} pos={"absolute"} style={{
                                right: "-20px",
                                top: "-20px"
                            }}>
                                <Button style={{
                                    outline: "none",
                                    backgroundColor: "transparent",
                                }} onClick={close}>
                                    <ImCross color='black' />
                                </Button>
                            </Box>
                        </Flex>

                        <Text c={"#333333ff"} fw={"600"}>
                            ${productData?.price?.toFixed(2) || "0.00"}
                        </Text>

                        <Text c={"#333333ff"}>
                            {productData?.description || "Product description not available."}
                        </Text>

                        <Flex justify={"space-between"} align={"center"}>
                            <IncreaseDecrease
                                initialValue={quantity}
                                onQuantityChange={handleQuantityChange}
                            />
                            <Box w={"65%"}>
                                <ButtonComponent
                                    data={"Add To Cart"}
                                    width={"100%"}
                                    onClick={handleModalAddToCart}
                                />
                            </Box>
                        </Flex>

                        <Box w={"90%"} m={"0 5%"} size={"0.5rem"} style={{
                            borderBottom: "1px dashed grey",
                        }}>
                        </Box>

                        <Link href={productData ? `/product/${productData.id}` : "/shop"}>
                            <ButtonComponent
                                data={"Go to Product Page"}
                                width={"100%"}
                                color={"#D3D3D3"}
                                textColor={"black"}
                            />
                        </Link>
                    </Stack>
                </Flex>
            </Modal>

            <Tooltip label={label} offset={12}>
                <Box
                    className={styles.productCard}
                    onClick={clickWorking}
                >
                    {icon}
                </Box>
            </Tooltip>
        </>
    )
}

export default productInfo