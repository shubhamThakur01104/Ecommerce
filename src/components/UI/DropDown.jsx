"use client";

import { HoverCard, Anchor, Text, Group, Box, Flex, BackgroundImage, Image, Grid, Stack, Title, Button } from '@mantine/core';
import { IoChevronDown } from "react-icons/io5";
import { commonStyle } from '@/utils/navbar.utils';
import { useState } from 'react';
import ButtonComponent from './Button.jsx';
import styles from "@/styles/image.module.css"
import { FaArrowRight } from "react-icons/fa6";
import Link from 'next/link';
import { useRouter } from "next/navigation";


const DropDown = ({ index, name, isHovered, isActive, onEnter, onLeave, onClick, isDarkNav }) => {
    const [isDropdownHovered, setIsDropdownHovered] = useState(false);
    const router = useRouter()


    const handleEnter = () => {
        onEnter(index)(); // since it's a curried function
        setIsDropdownHovered(true);
    };

    const handleLeave = () => {
        onLeave();
        setIsDropdownHovered(false);
    };

    // If either trigger or dropdown is hovered
    const finalHoverState = isHovered || isDropdownHovered;

    const data = [
        { name: "Bags", logo: "/BagIcon.png", description: "Stylish and spacious bags crafted to match your everyday elegance." },
        { name: "Shoes", logo: "/ShoesIcon.png", description: "Step up your game with comfort and style in every stride." },
        { name: "Glasses", logo: "/GlassesIcon.png", description: "Trendy eyewear that blends fashion with crystal-clear vision." },
        { name: "Perfumes", logo: "/PerfumeIcon.png", description: "Fragrances that leave a lasting impression, wherever you go." },
        { name: "Belts", logo: "/BeltIcon.png", description: "Premium belts that bring the perfect finishing touch to your outfit." }
    ]

    return (
        <HoverCard width={280} shadow="md" openDelay={0} closeDelay={0} withinPortal>
            <HoverCard.Target>
                <Box
                    pb={"1rem"}
                    style={commonStyle(finalHoverState, isActive, isDarkNav)}
                    onMouseEnter={handleEnter}
                    onMouseLeave={handleLeave}
                    onClick={() => onClick(name)}
                    pos={"relative"}
                >
                    <Group gap={5}>
                        <Text fw={"600"}>{name}</Text>
                        <IoChevronDown size={12} />
                    </Group>
                </Box>
            </HoverCard.Target>

            <HoverCard.Dropdown
                onMouseEnter={() => setIsDropdownHovered(true)}
                onMouseLeave={handleLeave}
                p={"0"}
                w={"88vw"}
                h={"80vh"}
                pos={"absolute"}
                top={135}
                m={"0 5rem"}
                style={{
                    borderRadius: "10px",
                    overflow: "hidden",

                }}
            >
                <Flex>
                    <Box
                        w={"30%"}
                        h={"100%"}
                        className={styles.boxContainer}
                        style={{ overflow: "hidden", position: "relative" }}
                    >
                        <Image src="/bag1.jpg" w={"100%"} h={"100%"} className={styles.shopBox} />

                        <Flex
                            pos={"absolute"}
                            bottom={20}
                            direction={"column"}
                            gap={"1.25rem"}
                            p={"2rem 3rem"}
                        >
                            <Text fw={"600"} c={"white"} ff={"Unbounded"} size={"0.95rem"} lh={"md"}>
                                YOU WILL LOVE THIS <br /> AWESOME HANDCRAFT
                            </Text>
                            <Link href={"/shop"} >
                                <ButtonComponent data={"More Info"} />
                            </Link>

                        </Flex>
                    </Box>


                    <Box w={"70%"} h={"100%"}>
                        <Flex px={"3rem"} direction={"column"}>
                            <Grid py={"xl"}>
                                {
                                    data.map((ele, index) => {
                                        return (
                                            <Grid.Col key={index} span={4} p={"1.85rem"} className={styles.boxHover} c={"black"}>
                                                <Link href={`/shop/${ele.name.toLowerCase()}`} style={{ textDecoration: "none", color: "inherit" }}>
                                                    <Flex direction="column" gap="md">
                                                        <Image src={ele.logo} w="30px" h="30px" />
                                                        <Title order={4}>{ele.name}</Title>
                                                        <Text size="0.85rem">{ele.description}</Text>
                                                    </Flex>
                                                </Link>
                                            </Grid.Col>
                                        )
                                    })
                                }
                            </Grid>
                            <Flex c={"gray"} align={"center"} justify={"center"} className={styles.buttonHover} w={"fit-content"} h={"fit-content"} gap={"lg"}>

                                <Link href="/shop"><Button p={"0"} m={"0"} className={styles.hoverTarget} color={"gray"} size={"xl"} variant='transparent' onClick={() => router.replace("/shop")}>View All Products</Button></Link>


                                <FaArrowRight size={"20"} className={styles.hoverTarget} />
                            </Flex>
                        </Flex>
                    </Box>
                </Flex>
            </HoverCard.Dropdown >
        </HoverCard >
    );
};

export default DropDown;
