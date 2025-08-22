"use client";

import { useHoverState } from "@/hooks/useHoverState";
import { Anchor, Flex, Group, Stack, Text, Box, Title } from "@mantine/core";
import { IoMdHeartEmpty } from "react-icons/io";
import { RxPerson } from "react-icons/rx";
import { RiSearch2Line, RiHandbagLine } from "react-icons/ri";
import DropDown from "./DropDown";
import React, { useState } from "react";

const Navbar = ({ link, bg, path , content }) => {
    const navFeatures = useHoverState();
    const navLinks = useHoverState();
    const navIcons = useHoverState();

    const features = [
        { name: "My Wishlist", icon: <IoMdHeartEmpty /> },
        { name: "Account", icon: <RxPerson /> },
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

    const isCustom = Boolean(link && bg);

    // Shared style for all anchors (nav + breadcrumb)
    const linkStyle = (isHovered, isActive) => ({
        color: isHovered || isActive ? "#ccc" : "white",
        textDecoration: "none",
        cursor: "pointer",
        fontWeight: "600",
        textShadow: "0px 2px 4px rgba(0,0,0,0.6)",
    });

    const [isHovered, setIsHovered] = useState(false)

    return (
        <Stack
            px="5.3rem"
            gap="xl"
            style={{
                background: isCustom ? `url(${bg}) center/cover no-repeat` : "black",
                color: "white",
                minHeight: isCustom ? content?"100vh": "60vh" : "auto",
                paddingTop: "2rem",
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
                                    color: isHovered || isActive ? "#ccc" : "white",
                                    cursor: "pointer",
                                }}
                                onMouseEnter={navFeatures.onEnter(index)}
                                onMouseLeave={navFeatures.onLeave}
                                onClick={() => navFeatures.onClick(item.name)}
                            >
                                {item.icon}
                                <Text size="0.80rem" fw={700}>
                                    {item.name}
                                </Text>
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
                                    style={linkStyle(isHovered, isActive)}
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
                                    color: isHovered ? "red" : "white",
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
                        <Anchor href={path} style={{
                            fontSize: "0.9rem",
                            textDecoration: "none",
                            color: isHovered ? "white" : "#ccc",
                            fontWeight: "600"
                        }}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            {link}
                        </Anchor>
                    </Flex>
                    <Title
                        order={1}
                        style={{
                            fontWeight: 700,
                            marginTop: "0.5rem",
                            color: "white",
                            fontFamily: "Unbounded"
                        }}
                    >
                        {link}
                    </Title>
                </Flex>
            )}
        </Stack>
    );
};

export default Navbar;
