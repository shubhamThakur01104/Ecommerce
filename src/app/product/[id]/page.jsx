"use client"

import Navbar from '@/components/Layout/Navbar.jsx'
import { Box, Image, Modal, Flex, Text, Stack, Title, Button, Divider, Loader } from '@mantine/core';
import '@mantine/core/styles.css';
import React, { useState, useEffect } from 'react'
import { useDisclosure } from '@mantine/hooks';
import { MdOutlineZoomIn } from "react-icons/md";
import ButtonComponent from '@/components/UI/Button.jsx';
import IncreaseDecrease from '@/utils/IncreaseDecrease.jsx';
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { FaCircleCheck } from "react-icons/fa6";
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice.js';
import { addToFavorites, removeFromFavorites } from '@/store/slices/favoritesSlice.js';

import styles from "@/styles/button.module.css"
import Footer from '@/components/Layout/Footer.jsx';
import Features from '@/components/UI/Features.jsx';
import ProductCard from '@/components/Product/ProductCard.jsx';
import productData from '@/data/productData.json';

const paymentImg1 = "/Payment1.png"
const paymentImg2 = "/Payment2.png"
const paymentImg3 = "/Payment3.png"
const paymentImg4 = "/Payment4.png"

const speciality = [
    " Premium Quality",
    "Worldwide Shipping",
    "Money Back Guarantee"
]

const paymentLogo = [
    paymentImg1, paymentImg2, paymentImg3, paymentImg4
]

const page = () => {
    const params = useParams();
    const productId = params?.id;
    const dispatch = useDispatch();
    const [quantity, setQuantity] = useState(1);

    // Get favorites from Redux store
    const favoriteItems = useSelector((state) => state.favorites.items);
    const [isFavorite, setIsFavorite] = useState(false);

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0); // Track selected image index
    
    // Loading states for cart and wishlist operations
    const [cartLoading, setCartLoading] = useState(false);
    const [wishlistLoading, setWishlistLoading] = useState(false);

    const content = {
        color: "white",
        height: "fit-content",
        fontColor: "black",
        productDescription: true
    }
    const [opened, { open, close }] = useDisclosure(false);
    const [zoom, setZoom] = useState(false)

    useEffect(() => {
        if (productId) {
            // Try to find the product by ID, handling both string and number comparisons
            const foundProduct = productData.find(item => {
                // Handle both string and number comparisons
                return item.id === parseInt(productId) || item.id.toString() === productId;
            });

            if (foundProduct) {
                const formattedProduct = {
                    id: foundProduct.id,
                    title: foundProduct.title,
                    price: foundProduct.price,
                    description: foundProduct.description,
                    category: foundProduct.category,
                    images: foundProduct.images,
                    brand: foundProduct.brand,
                    rating: foundProduct.rating,
                    inStock: foundProduct.inStock,
                    quantity: foundProduct.quantity
                };
                setProduct(formattedProduct);
                // Set the first image as selected by default
                setSelectedImage(0);
            }
            setLoading(false);
        }
    }, [productId]);

    // Check if product is in favorites
    useEffect(() => {
        if (product) {
            const inFavorites = favoriteItems.some(item => item.id === product.id);
            setIsFavorite(inFavorites);
        }
    }, [favoriteItems, product]);

    // Handle quantity change
    const handleQuantityChange = (newQuantity) => {
        setQuantity(newQuantity);
    };

    // Add handleAddToCart function
    const handleAddToCart = () => {
        if (product) {
            setCartLoading(true);
            // Format product data to match cartSlice expectations
            const productToAdd = {
                id: product.id,
                name: product.title,
                title: product.title,
                price: product.price,
                images: product.images,
                inStock: product.inStock,
                quantity: quantity // Use the selected quantity
            };
            dispatch(addToCart(productToAdd));
            
            // Reset loading state after a short delay to show loading indicator
            setTimeout(() => {
                setCartLoading(false);
            }, 500);
        }
    };

    // Handle wishlist toggle
    const handleToggleWishlist = () => {
        if (product) {
            setWishlistLoading(true);
            if (isFavorite) {
                dispatch(removeFromFavorites(product.id));
            } else {
                // Format product data to match favoritesSlice expectations
                const productToAdd = {
                    id: product.id,
                    name: product.title,
                    title: product.title,
                    price: product.price,
                    images: product.images,
                    inStock: product.inStock,
                    category: product.category
                };
                dispatch(addToFavorites(productToAdd));
            }
            // Update local state immediately for UI feedback
            setIsFavorite(!isFavorite);
            
            // Reset loading state after a short delay to show loading indicator
            setTimeout(() => {
                setWishlistLoading(false);
            }, 500);
        }
    };

    // Handle image selection
    const handleImageSelect = (index) => {
        setSelectedImage(index);
    };

    if (loading) {
        return (
            <>
                <Navbar content={content} isDarkNav={false} />
                <Flex w={"100%"} h={"100vh"} align={"center"} justify={"center"} bg={"white"}>
                    <Loader size="md" color="black" />
                </Flex>
            </>
        );
    }

    if (!product) {
        return (
            <>
                <Navbar content={content} isDarkNav={false} />
                <Flex w={"100%"} h={"100vh"} align={"center"} justify={"center"} bg={"white"}>
                    <Text>Product not found</Text>
                </Flex>
            </>
        );
    }

    return (
        <>
            <Navbar content={content} isDarkNav={false} />
            <Stack px={"5.3rem"} gap={"xl"}
                bg={"white"} c={"black"}
            >
                {/* Main Image Display */}
                <Flex w={"100%"} h={"70vh"} align={"center"} justify={"center"} pos={"relative"}>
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
                            <Flex pos={"absolute"} top={20} right={20} align={"center"} gap={"md"} w={"fit-content"}>
                                {
                                    !zoom &&
                                    <>
                                        <MdOutlineZoomIn color='black' size={"1.4rem"} fontWeight={"500"} onClick={() => setZoom(!zoom)} />
                                        <Text size={"1.5rem"} onClick={close} style={{
                                            cursor: "pointer",
                                            color: "black"
                                        }}> ✖</Text>
                                    </>
                                }
                            </Flex>

                            <Image src={product.images[selectedImage]} onClick={() => setZoom(!zoom)} style={{
                                width: zoom ? "100%" : "70%",
                                cursor: zoom ? "zoom-out" : "zoom-in"
                            }} />
                        </Flex>
                    </Modal>
                    <Box 
                        w={"100%"} 
                        h={"100%"} 
                        onClick={open} 
                        style={{
                            backgroundPosition: "center",
                            backgroundSize: "cover",
                            backgroundImage: `url(${product.images[selectedImage]})`,
                            borderRadius: "15px",
                            cursor: "zoom-in",
                            transition: "transform 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "scale(1.02)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                        }}
                    />
                </Flex>

                {/* Thumbnail Images in a Row */}
                <Flex w={"100%"} gap={"4rem"} justify={"center"} wrap={"wrap"}>
                    {product.images.map((image, index) => (
                        <Box
                            key={index}
                            onClick={() => handleImageSelect(index)}
                            style={{
                                border: selectedImage === index ? "3px solid orange" : "1px solid #e0e0e0",
                                borderRadius: "8px",
                                cursor: "pointer",
                                padding: "5px",
                                transition: "all 0.3s ease",
                                width: "120px",
                                height: "120px",
                                backgroundPosition: "center",
                                backgroundSize: "cover",
                                backgroundImage: `url(${image})`,
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "scale(1.05)";
                                e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "scale(1)";
                                e.currentTarget.style.boxShadow = "none";
                            }}
                        />
                    ))}
                </Flex>

                <Flex
                    style={{
                        border: "1px solid gray",
                        minHeight: "40vh",
                        borderRadius: "15px",
                        width: "100%",
                    }}
                >
                    <Stack w="55%" p="xl" gap="xl" >
                        <Title order={3} ff="Unbounded">{product.title}</Title>
                        <Text size="1.2rem" fw={700}>${product.price.toFixed(2)}</Text>
                        <Text style={{ whiteSpace: "pre-line" }}>{product.description}</Text>

                        <Flex gap="md">
                            <IncreaseDecrease 
                                initialValue={quantity}
                                onQuantityChange={handleQuantityChange}
                            />
                            <ButtonComponent 
                                data={cartLoading ? "Adding..." : "Add To Cart"} 
                                width 
                                onClick={handleAddToCart} 
                                disabled={cartLoading}
                            />
                            {cartLoading && (
                                <Loader size="md" color="black" style={{ marginLeft: '10px' }} />
                            )}
                        </Flex>
                    </Stack>

                    <Divider size="xs" orientation="vertical" />

                    <Stack w="45%" p="xl" gap="xl">
                        <Button 
                            w="fit-content" 
                            variant="outline"
                            className={styles.buttonStyle}
                            onClick={handleToggleWishlist}
                            style={{
                                transition: "all 0.3s ease",
                                backgroundColor: isFavorite ? "#ffebee" : "transparent"
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "scale(1.05)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "scale(1)";
                            }}
                            disabled={wishlistLoading}
                        >
                            <Flex align="center" gap="md" className={styles.buttonText}>
                                {wishlistLoading ? (
                                    <Loader size="md" color="black" />
                                ) : isFavorite ? (
                                    <FaHeart color="red" size={20} />
                                ) : (
                                    <FaRegHeart size={20} />
                                )}
                                {wishlistLoading ? "Updating..." : isFavorite ? "Remove from Wishlist" : "Add to Wishlist"}
                            </Flex>
                        </Button>

                        <Divider size="xs" />

                        <Flex gap="xs">
                            <Text ff="Unbounded" fw={400}>CATEGORY</Text>
                            <Text>:</Text>
                            <Text ff="Unbounded" c="gray">
                                {product.category}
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
                        {productData
                            .filter(item => item.category === product.category && item.id !== product.id)
                            .slice(0, 4)
                            .map((item, index) => (
                                <ProductCard
                                    key={item.id}
                                    category={item.category}
                                    id={item.id}
                                    price={`$${item.price.toFixed(2)}`}
                                    img={item.images[0]}
                                    title={item.title}
                                    productData={item} // Pass complete product data
                                />
                            ))
                        }
                    </Flex>
                </Stack>
            </Stack>
            <Features />
            <Footer />
        </>
    )
}

export default page