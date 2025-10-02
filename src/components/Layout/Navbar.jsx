"use client";

import { useHoverState } from "@/hooks/useHoverState.js";
import { Flex, Group, Stack, Text, Box, Title } from "@mantine/core";
import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { RxPerson } from "react-icons/rx";
import { RiSearch2Line, RiHandbagLine } from "react-icons/ri";
import DropDown from "../UI/DropDown.jsx";
import React, { useState } from "react";
import { GoThumbsup } from "react-icons/go";
import { FaTruckFast } from "react-icons/fa6";
import AddToCart from "@/modals/AddToCart.modal.jsx";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from 'react-redux';

const Navbar = ({ content, isDarkNav, subCategory }) => {
    const navFeatures = useHoverState();
    const navLinks = useHoverState();
    const navIcons = useHoverState();
    const router = useRouter();
    
    // Get favorite items count from Redux store
    const favoriteItems = useSelector((state) => state.favorites.items);

    const features = [
        { name: "Account", icon: <RxPerson />, link: "login" },
    ];

    const links = [
        { name: "Home", href: "/" },
        { name: "Shop", href: "shop" },
        { name: "About Us", href: "aboutUs" },
        { name: "Contact Us", href: "contact" },
    ];

    const speaciality = [
        {
            icon: <GoThumbsup size={17} />,
            title: "High Quality",
            details: "Every element is meticulously designed for superior aesthetics, function, and long-term satisfaction."

        },
        {
            icon: <FaTruckFast size={20} />,
            title: "Fast Delivery",
            details: "Most orders delivered within 1–2 days, right to your doorstep."

        },
    ]

    const isCustom = Boolean(content.link);

    // Shared style for all anchors (nav + breadcrumb)
    const linkStyle = (isHovered, isActive) => ({
        color: content.productDescription ?
            (isHovered || isActive ? "darkred" : content.fontColor) :
            (isHovered || isActive ? "#ccc" : "white"), textDecoration: "none",
        cursor: "pointer",
        fontWeight: "600",
    });

    const [isHovered, setIsHovered] = useState(false);

    return (
        <Stack
            px="5.3rem"
            gap="xl"
            style={{
                background: content.isImg ? `url(${content.bg})` : content.color,
                color: content.fontColor ? content.fontColor : "white",
                minHeight: content.height,
                paddingTop: "2rem",
                backgroundPosition: "center",
                backgroundSize: "cover",
                objectFit: "cover"
            }}
        >
            {/* Top nav with logo and features */}
            <Flex justify="space-between">
                <Text size="1.5rem" fw={700}>
                    Shubham
                </Text>

                <Group gap="xl">
                    {features.map((item, index) => {
                        const isHovered = index === navFeatures.hoverIndex;
                        const isActive = item.name === navFeatures.activeName;

                        return (
                            <Group
                                key={index}
                                gap={5}
                                style={{

                                    color: content.productDescription ?
                                        (isHovered || isActive ? "darkred" : content.fontColor) :
                                        (isHovered || isActive ? "#ccc" : "white"),
                                    cursor: "pointer",

                                }}
                                onMouseEnter={navFeatures.onEnter(index)}
                                onMouseLeave={navFeatures.onLeave}
                                onClick={() => navFeatures.onClick(item.name)}
                            >
                                {item.icon}
                                <Link href={`/${item.link}`} size="0.80rem" fw={700} style={{
                                    textDecoration: "none",
                                    color: content.productDescription ?
                                        (isHovered || isActive ? "darkred" : content.fontColor) :
                                        (isHovered || isActive ? "#ccc" : "white"),
                                    cursor: "pointer",
                                }}>
                                    {item.name}
                                </Link>
                            </Group>
                        );
                    })}
                    
                    {/* Wishlist icon with count */}
                    <Group
                        gap={5}
                        style={{
                            color: content.productDescription ?
                                (isHovered ? "darkred" : content.fontColor) :
                                (isHovered ? "#ccc" : "white"),
                            cursor: "pointer",
                        }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        onClick={() => router.push('/wishlist')}
                    >
                        {favoriteItems.length > 0 ? (
                            <IoMdHeart size={20} color="red" />
                        ) : (
                            <IoMdHeartEmpty size={20} />
                        )}
                        <Text 
                            size="0.80rem" 
                            fw={700} 
                            style={{
                                textDecoration: "none",
                                color: content.productDescription ?
                                    (isHovered ? "darkred" : content.fontColor) :
                                    (isHovered ? "#ccc" : "white"),
                                cursor: "pointer",
                            }}
                        >
                            Wishlist
                        </Text>
                        {favoriteItems.length > 0 && (
                            <Box
                                style={{
                                    background: 'red',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: '18px',
                                    height: '18px',
                                    fontSize: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                {favoriteItems.length}
                            </Box>
                        )}
                    </Group>
                </Group>
            </Flex>

            {/* Bottom nav with links and icons */}
            <Flex justify="space-between">
                <Group gap="xl">
                    {links.map((linkItem, index) => {
                        const isHovered = index === navLinks.hoverIndex;
                        const isActive = linkItem.name === navLinks.activeName;
                        if (linkItem.name === "Shop") {
                            return (
                                <Link key={index} href={`/${linkItem.href}`} style={{
                                    textDecoration: "none",
                                    marginTop: "1rem",
                                }}>
                                    <DropDown
                                        key={index}
                                        index={index}
                                        name={linkItem.name}
                                        hoverIndex={navLinks.hoverIndex}
                                        onEnter={navLinks.onEnter}
                                        onLeave={navLinks.onLeave}
                                        isDarkNav={isDarkNav}
                                    />
                                </Link>

                            );
                        }
                        return (
                            <Link
                                pb="1rem"
                                key={index}
                                href={linkItem.href}
                                style={linkStyle(isHovered, isActive)}
                                onMouseEnter={navLinks.onEnter(index)}
                                onMouseLeave={navLinks.onLeave}
                                onClick={() => navLinks.onClick(linkItem.name)}

                            >
                                {linkItem.name}
                            </Link>
                        );
                    })}
                </Group>

                <Group gap="xl">
                    <AddToCart fontColor={content.fontColor} productDescription={content.productDescription} />
                </Group>
            </Flex>

            {/* Extra breadcrumb + title for custom pages */}
            {isCustom && (
                <Flex direction={"column"} gap={"md"} mt={"5rem"}>
                    <Flex gap={"md"} size="0.7rem" style={{ fontWeight: 500 }} align={"center"}>
                        <Link href="/" style={{
                            textDecoration: "none",
                            fontSize: "0.9rem",
                            color: "red",
                        }}>
                            Home
                        </Link>
                        <Text fs={"0.9rem"}>&gt;</Text>
                        {
                            content.path === "Shop" || content.path === "shop" ?
                                <Text style={{
                                    cursor: "pointer",
                                    fontSize: "0.9rem",
                                    textDecoration: "none",
                                    fontWeight: "500",
                                    color: subCategory ? "red" : (isHovered ? "white" : "#ccc")
                                }}
                                    onMouseEnter={() => setIsHovered(true)}
                                    onMouseLeave={() => setIsHovered(false)}
                                    onClick={() => router.replace("/shop")} >Shop</Text> :

                                <Link href={content.path} style={{
                                    fontSize: "0.9rem",
                                    textDecoration: "none",
                                    fontWeight: "500",
                                    color: subCategory ? "red" : (isHovered ? "white" : "#ccc")
                                }}
                                    onMouseEnter={() => setIsHovered(true)}
                                    onMouseLeave={() => setIsHovered(false)}
                                >
                                    {content.link}
                                </Link>
                        }
                        {
                            subCategory && (
                                <>
                                    <Text fs={"0.9rem"}>&gt;</Text>
                                    <Text style={{
                                        fontSize: "0.9rem",
                                        textDecoration: "none",
                                        color: isHovered ? "white" : "#ccc",
                                        fontWeight: "500",
                                        cursor: "pointer"
                                    }}
                                        onMouseEnter={() => setIsHovered(true)}
                                        onMouseLeave={() => setIsHovered(false)}
                                    >
                                        {subCategory.charAt(0).toUpperCase() + subCategory.slice(1)}
                                    </Text>
                                </>
                            )
                        }

                    </Flex>
                    {
                        content.link === "Shop" && !subCategory ? <Flex>
                            <Stack w={"65%"} gap={"xl"}>

                                <Title w={"70%"} order={1} ff={"Unbounded"}>EXPLORE OUR AWESOME PRODUCTS</Title>
                                <Text w={"70%"}>Discover a wide range of quality products at the best prices. Shop now with secure checkout and fast delivery.</Text>

                                <Box style={{
                                    width: "100%",
                                    height: "1px",
                                    backgroundColor: "grey"
                                }}></Box>
                                <Flex c={"white"} justify={"flex-start"} gap={"5rem"}>
                                    {speaciality.map((ele, index) => {
                                        return (
                                            <Flex key={index} gap={20} w={"325px"} h={"fit-content"}>
                                                <Flex align={"center"} style={{
                                                    border: "2px solid white",
                                                    borderRadius: "100%",
                                                    width: "30px",
                                                    height: "30px",
                                                    padding: "5px",
                                                }}>
                                                    {ele.icon}
                                                </Flex>

                                                <Flex direction={"column"} gap={"md"}>
                                                    <Title order={5}>
                                                        {ele.title}
                                                    </Title>
                                                    <Text size={"0.90rem"} style={{
                                                        lineHeight: "1.25rem"
                                                    }}>
                                                        {ele.details}
                                                    </Text>
                                                </Flex>
                                            </Flex>
                                        )
                                    })}

                                </Flex>
                            </Stack>

                        </Flex> :
                            <Title
                                order={1}
                                style={{
                                    fontWeight: 700,
                                    marginTop: "0.5rem",
                                    color: "white",
                                    fontFamily: "Unbounded",
                                    textTransform: "uppercase"
                                }}
                            >
                                {subCategory ? subCategory : content.link}
                            </Title>
                    }

                </Flex>
            )}
        </Stack>
    );
};

export default Navbar;