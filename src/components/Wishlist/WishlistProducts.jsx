import { MdDeleteForever } from "react-icons/md";
import { Box, Divider, Flex, Image, Stack, Text, Button, Loader } from '@mantine/core';
import React, { useState } from 'react';
import styles from "@/styles/cart.module.css";
import { useDispatch } from 'react-redux';
import { removeFromFavorites } from '@/store/slices/favoritesSlice.js';
import { useRouter } from 'next/navigation';
import { addToCart } from '@/store/slices/cartSlice.js';

const WishlistProducts = ({ data }) => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [cartLoading, setCartLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const handleDeleteItem = () => {
        setDeleteLoading(true);
        dispatch(removeFromFavorites(data.id));
        // Reset loading state after a short delay to show loading indicator
        setTimeout(() => {
            setDeleteLoading(false);
        }, 500);
    };

    const handleAddToCart = async (e) => {
        // Prevent click from propagating to the parent div
        e.stopPropagation();
        setCartLoading(true);
        // Add the item to cart
        dispatch(addToCart(data));
        
        // Reset loading state after a short delay to show loading indicator
        setTimeout(() => {
            setCartLoading(false);
        }, 500);
        
        // Optionally redirect to cart page
        // router.push('/cart');
    };

    const handleProductClick = () => {
        router.push(`/product/${data.id}`);
    };

    return (
        <Stack>
            <Flex 
                w={"100%"} 
                justify={"space-between"} 
                align={"center"}
                onClick={handleProductClick}
                style={{ cursor: 'pointer' }}
                py={"md"}
            >
                <Flex w={"50%"} gap={"xl"} align={"center"}>
                    <Box
                        style={{
                            position: "relative",
                            width: "75px",
                            height: "75px",
                            borderRadius: "8px",
                            backgroundPosition: "center",
                            backgroundSize: "cover",
                            backgroundImage: `url(${data.images[0]})`,
                            transition: "transform 0.3s ease",
                            flexShrink: 0,
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "scale(1.1)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                        }}
                    />
                    <Stack gap={"xs"}>
                        <Text fw={500} size="lg">
                            {data.name.length > 30 ? data.name.substring(0, 30) + "..." : data.name}
                        </Text>
                        <Text c="dimmed" size="sm">
                            {data.category}
                        </Text>
                    </Stack>
                </Flex>
                <Flex w={"20%"} align={"center"} justify={"center"}>
                    <Text fw={600} size="lg">
                        ${data.price.toFixed(2)}
                    </Text>
                </Flex>
                <Flex w={"30%"} justify={"flex-end"} gap={"md"} align={"center"}>
                    <Button 
                        size="sm" 
                        variant="outline" 
                        color="orange"
                        onClick={handleAddToCart}
                        style={{ minWidth: "120px" }}
                        disabled={cartLoading}
                    >
                        {cartLoading ? (
                            <Flex align="center" gap="xs">
                                <Loader size="xs" color="black" />
                                <span>Adding...</span>
                            </Flex>
                        ) : "Add to Cart"}
                    </Button>
                    <Box ml={"xl"}>
                        {deleteLoading ? (
                            <Loader size="xs" color="black" />
                        ) : (
                            <MdDeleteForever
                                className={styles.delete}
                                size={24}
                                onClick={handleDeleteItem}
                                style={{ cursor: 'pointer' }}
                            />
                        )}
                    </Box>
                </Flex>
            </Flex>
            <Divider size={"sm"} my={"xs"} variant={"dotted"} />
        </Stack>
    )
}

export default WishlistProducts;