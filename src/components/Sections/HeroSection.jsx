"use client";

import ButtonComponent from '@/components/UI/Button.jsx';
import { Flex, Group, Text, Title, Image, Box } from '@mantine/core';
import React from 'react';
import CountingNumbers from '@/utils/CountingNumbers.utils.jsx';
import { useInView } from 'react-intersection-observer';
import styles from "@/styles/image.module.css"
import Link from 'next/link';


const HeroSection = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3,
    });

    return (
        <Flex bg="black" w="100%" h={"fit-content"} style={{ zIndex: 1 }} px={"5.3rem"} pt={"7rem"} pb={"2rem"}>
            <Flex c="white" w="50%" direction="column" gap={"xl"} >
                <Title order={1} size={"2.85rem"} ff={"Unbounded"}>
                    Essentials That Inspire Confidence, Crafted for You
                </Title>

                <Text ff="Unbounded">
                    Accessories that define your presence — from bold silhouettes to subtle details, shop the collection that completes your look.
                </Text>
                <Link href={"shop"}>
                    <ButtonComponent data="Visit Shop" />
                </Link>

                <Flex ref={ref} gap="md" h={"fit-content"} mt={"lg"}>
                    {inView && (
                        <>
                            <Flex gap={"md"} align={"center"} w={"50%"}>
                                <CountingNumbers value={20} />
                                <Text w={"175px"}>brands are available.</Text>
                            </Flex>
                            <Flex gap={"md"} align={"center"} w={"50%"}>
                                <CountingNumbers value={5} />
                                <Text>years working experience.</Text>
                            </Flex>
                        </>
                    )}
                </Flex>
            </Flex>
            <Flex w={"50%"} mx={"md"} >

                <Image src={"/Shoes1.jpg"} style={{
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                }} />
            </Flex>

        </Flex >
    );
};

export default HeroSection;
