"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import React, { useEffect, useRef, useState } from "react";
import { Box, Flex, Image, Text, Title } from "@mantine/core";
import { PiHandbagBold } from "react-icons/pi";
import { FaRegHeart } from "react-icons/fa";
import { GoEye } from "react-icons/go";
import styles from "@/styles/productCard.module.css"

gsap.registerPlugin(useGSAP);

const ProductCard = () => {
    const icons = [<PiHandbagBold />, <FaRegHeart />, <GoEye />];
    const [isHovered, setIsHovered] = useState(false);
    const boxRef = useRef(null);
    const imgRef = useRef(null);

    // Animate on hover
    useEffect(() => {
        if (isHovered) {
            gsap.to(boxRef.current, {
                y: 0,
                opacity: 1,
                duration: 0.4,
                ease: "power3.out",
            });
            gsap.to(imgRef.current, {
                scale: 1.2,
                ease: "power3.out",
            })
        } else {
            gsap.to(boxRef.current, {
                y: 20,
                opacity: 0,
                duration: 0.4,
                ease: "power3.in",
            });
            gsap.to(imgRef.current, {
                scale: 1,
                ease: "power3.in"

            })
        }
    }, [isHovered]);

    return (
        <Flex
            direction={"column"}
            justify={"space-around"}
            gap={5}
            w={"fit-content"}
            className={styles.cardBox}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Box

                style={{
                    width: "325px",
                    height: "250px",
                    position: "relative",
                    borderRadius: "15px",
                    overflow: "hidden"
                }}
            >
                <Image ref={imgRef} className={styles.cardImage} src={"/Bag2.jpg"} style={{
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    borderRadius: "15px",
                    width: "325px",
                    height: "250px"
                }} />
                <Flex
                    ref={boxRef}
                    className="card-box"
                    w={"250px"}
                    h={"40px"}
                    style={{
                        position: "absolute",
                        bottom: 20,
                        left: 35,
                        justifyContent: "space-evenly",
                        alignItems: "center",
                        // opacity: isHovered ? 1 : 0,
                        transition: "opacity 0.2s ease-in-out",
                        borderRadius: "5px",
                        backgroundColor: "white"
                    }}
                >
                    {icons.map((ele, idx) => (
                        <Box className={styles.productCard} key={idx} style={{ color: "grey", fontSize: "20px", cursor: "pointer" }}>
                            {ele}
                        </Box>
                    ))}
                </Flex>
            </Box>
            <Text className={styles.cardCategory} mt={"md"}>
                Plates
            </Text>
            <Title className={styles.cardTitle} order={4}>
                Amet Busto
            </Title>
            <Text c={"grey"}>
                $120.00
            </Text>
        </Flex>
    );
};

export default ProductCard;
