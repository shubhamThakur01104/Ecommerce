"use client";

import React, { useState, useEffect } from "react";
import { Box, Flex, Image, Text, Title, Tooltip, Loader } from "@mantine/core";
import { PiHandbagBold } from "react-icons/pi";
import { GoEye } from "react-icons/go";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import textStyle from "@/styles/productCard.module.css";
import styles from "@/styles/image.module.css";
import wishlistStyles from "@/styles/wishlist.module.css";

import ProductInfo from "@/modals/ProductInfo.modal.jsx";
import { addToCart } from "@/store/slices/cartSlice.js";
import { addToFavorites, removeFromFavorites } from "@/store/slices/favoritesSlice.js";

const ProductCard = ({ id, title, category, img, price, productData }) => {
    const dispatch = useDispatch();
    const router = useRouter();

    // Redux wishlist items
    const favoriteItems = useSelector((state) => state.favorites.items);

    // Local state for instant feedback (optimistic update)
    const [isFavorite, setIsFavorite] = useState(false);

    // Loading states
    const [cartLoading, setCartLoading] = useState(false);
    const [wishlistLoading, setWishlistLoading] = useState(false);
    // Removed the individual product loading state

    // Sync local state with Redux whenever store changes
    useEffect(() => {
        const inFavorites = favoriteItems.some((item) => item.id === id);
        setIsFavorite(inFavorites);
    }, [favoriteItems, id]);

    // Ensure price is a number
    const formattedPrice =
        typeof price === "string" ? parseFloat(price.replace("$", "")) : price;

    // ---------- Handlers ----------
    const handleAddToCart = async () => {
        setCartLoading(true);
        const productToAdd = productData || {
            id,
            title,
            name: title,
            category,
            price: formattedPrice,
            images: [img],
            inStock: true,
        };

        dispatch(addToCart(productToAdd));

        // Reset loading state after a short delay to show loading indicator
        setTimeout(() => {
            setCartLoading(false);
        }, 500);

        router.push("/cart"); // You can remove this if you don't want auto-redirect
    };

    const handleToggleFavorite = async (e) => {
        // Prevent event from bubbling up
        e.stopPropagation();

        setWishlistLoading(true);
        const productToAdd = productData || {
            id,
            title,
            name: title,
            category,
            price: formattedPrice,
            images: [img],
            inStock: true,
        };

        // 🔥 Optimistic update: flip local state immediately
        setIsFavorite((prev) => !prev);

        if (isFavorite) {
            dispatch(removeFromFavorites(id));
        } else {
            dispatch(addToFavorites(productToAdd));
        }

        // Reset loading state after a short delay to show loading indicator
        setTimeout(() => {
            setWishlistLoading(false);
        }, 500);
    };

    // ---------- Wishlist Button Component ----------
    const WishlistButton = () => (
        <Tooltip label={isFavorite ? "Remove from wishlist" : "Add to wishlist"} offset={12}>
            <Box
                className={styles.productCard}
                onClick={handleToggleFavorite}
                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                {wishlistLoading ? (
                    <Loader size="sm" color="black" />
                ) : isFavorite ? (
                    <FaHeart className={wishlistStyles.filled} />
                ) : (
                    <FaRegHeart className={wishlistStyles.outlined} />
                )}
            </Box>
        </Tooltip>
    );

    // ---------- Icons ----------
    const icons = [
        {
            icon: cartLoading ? <Loader size="xs" color="black" /> : <PiHandbagBold />,
            label: "Add to cart",
            onClick: handleAddToCart,
        },
        {
            customComponent: <WishlistButton key={isFavorite ? 'filled' : 'outlined'} />,
            label: isFavorite ? "Remove from wishlist" : "Add to wishlist",
        },
        {
            icon: <GoEye />,
            label: "Quick view",
            productData: productData || {
                id,
                title,
                price: formattedPrice,
                description: `${title} - High quality product in the ${category} category.`,
                images: [img],
                inStock: true,
            },
        },
    ];

    return (
        <Flex direction="column" gap={5} w="fit-content" h="fit-content" className={styles.cardBox}>
            {/* Image + hover icons */}
            <Box className={styles.hoverBox}>
                <Link href={`/product/${id.toString()}`}>
                    <Image src={img} alt={title} className={styles.cardImage} />
                </Link>
                <Flex className={styles.IconBox}>
                    {icons.map((ele, idx) => (
                        ele.customComponent ? (
                            ele.customComponent
                        ) : (
                            <ProductInfo
                                key={idx}
                                icon={ele.icon}
                                label={ele.label}
                                onClick={() => {
                                    ele.onClick();
                                    console.log("This is clicked.");
                                }}
                                productData={ele.productData}
                            />
                        )
                    ))}
                </Flex>
            </Box>

            {/* Category */}
            <Link href={`/shop/${category.toLowerCase()}`} style={{ textDecoration: "none", color: "grey" }}>
                <Text className={textStyle.cardCategory} mt="md">
                    {category}
                </Text>
            </Link>

            {/* Title */}
            <Link href={`/product/${id.toString()}`} style={{ textDecoration: "none" }}>
                <Title className={textStyle.cardTitle} order={4}>
                    {title}
                </Title>
            </Link>

            {/* Price */}
            <Text c="grey">${formattedPrice}</Text>
        </Flex>
    );
};

export default ProductCard;