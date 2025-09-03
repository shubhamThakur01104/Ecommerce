"use client";

import { useHoverState } from "@/hooks/useHoverState";
import { Anchor, Flex, Group, Stack, Text, Box, Title } from "@mantine/core";
import { IoMdHeartEmpty } from "react-icons/io";
import { RxPerson } from "react-icons/rx";
import { RiSearch2Line, RiHandbagLine } from "react-icons/ri";
import DropDown from "./DropDown";
import React, { useState } from "react";
import { GoThumbsup } from "react-icons/go";
import { FaTruckFast } from "react-icons/fa6";

const Navbar = ({ content, isDarkNav, subCategory }) => {
    const navFeatures = useHoverState();
    const navLinks = useHoverState();
    const navIcons = useHoverState();

    const features = [
        { name: "My Wishlist", icon: <IoMdHeartEmpty />, link: "" },
        { name: "Account", icon: <RxPerson />, link: "login" },
    ];

    const links = [
        { name: "Home", href: "/" },
        { name: "Shop", href: "shop" },
        { name: "About Us", href: "aboutUs" },
        { name: "Contact Us", href: "contact" },
    ];

    const icons = [
        { icon: <RiSearch2Line size={20} /> },
        { icon: <RiHandbagLine size={20} /> },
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

    const [isHovered, setIsHovered] = useState(false)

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
                                <Anchor href={item.link} size="0.80rem" fw={700} style={{
                                    textDecoration: "none",
                                    color: content.productDescription ?
                                        (isHovered || isActive ? "darkred" : content.fontColor) :
                                        (isHovered || isActive ? "#ccc" : "white"),
                                    cursor: "pointer",
                                }}>
                                    {item.name}
                                </Anchor>
                            </Group>
                        );
                    })}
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
                                <DropDown
                                    href={linkItem.href}
                                    key={index}
                                    index={index}
                                    name={linkItem.name}
                                    hoverIndex={navLinks.hoverIndex}
                                    onEnter={navLinks.onEnter}
                                    onLeave={navLinks.onLeave}
                                    isDarkNav={isDarkNav}
                                />
                            );
                        }
                        return (
                            <Anchor
                                pb="1rem"
                                key={index}
                                href={linkItem.href}
                                style={linkStyle(isHovered, isActive)}
                                onMouseEnter={navLinks.onEnter(index)}
                                onMouseLeave={navLinks.onLeave}
                                onClick={() => navLinks.onClick(linkItem.name)}

                            >
                                {linkItem.name}
                            </Anchor>
                        );
                    })}
                </Group>

                <Group gap="xl">
                    {icons.map((item, index) => {
                        const isHovered = index === navIcons.hoverIndex;
                        return (
                            <Box
                                key={index}
                                style={{
                                    color: content.productDescription ?
                                        (isHovered ? "darkred" : content.fontColor) :
                                        (isHovered ? "red" : "white"), textDecoration: "none",
                                    cursor: "pointer",
                                }}
                                onMouseEnter={navIcons.onEnter(index)}
                                onMouseLeave={navIcons.onLeave}
                            >
                                {item.icon}
                            </Box>
                        );
                    })}
                </Group>
            </Flex>

            {/* Extra breadcrumb + title for custom pages */}
            {isCustom && (
                <Flex direction={"column"} gap={"md"} mt={"5rem"}>
                    <Flex gap={"md"} size="0.7rem" style={{ fontWeight: 500 }} align={"center"}>
                        <Anchor href="/" style={{
                            textDecoration: "none",
                            fontSize: "0.9rem"
                        }} c={"red"}>
                            Home
                        </Anchor>
                        <Text fs={"0.9rem"}>&gt;</Text>
                        <Anchor href={content.path} c={subCategory ? "red" : (isHovered ? "white" : "#ccc")} style={{
                            fontSize: "0.9rem",
                            textDecoration: "none",
                            fontWeight: "500"
                        }}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            {content.link}
                        </Anchor>
                        {
                            subCategory && (
                                <>
                                    <Text fs={"0.9rem"}>&gt;</Text>
                                    <Anchor href={subCategory} style={{
                                        fontSize: "0.9rem",
                                        textDecoration: "none",
                                        color: isHovered ? "white" : "#ccc",
                                        fontWeight: "500"
                                    }}
                                        onMouseEnter={() => setIsHovered(true)}
                                        onMouseLeave={() => setIsHovered(false)}
                                    >
                                        {subCategory}
                                    </Anchor>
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
