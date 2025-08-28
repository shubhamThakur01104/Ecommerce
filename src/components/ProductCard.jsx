"use client";

import React, { useRef } from "react";
import { Box, Flex, Image, Text, Title, Tooltip } from "@mantine/core";
import { PiHandbagBold } from "react-icons/pi";
import { FaRegHeart } from "react-icons/fa";
import { GoEye } from "react-icons/go";
import textStyle from "@/styles/productCard.module.css"
import styles from "@/styles/image.module.css"
import ProductInfo from "@/modals/ProductInfo.modal";


const ProductCard = () => {
    const imgRef = useRef(null);

    const icons = [{
        icon: <PiHandbagBold />,
        label: "Add to cart",

    }, {
        icon: <FaRegHeart />,
        label: "Add to wishlist",
    }, {
        icon: <GoEye />,
        label: "Quick view",
    }];

    return (
        <Flex
            direction={"column"}
            justify={"space-around"}
            gap={5}
            w={"fit-content"}
            className={styles.cardBox}
            h={"fit-content"}
        >
            <Box className={styles.hoverBox}>
                <Image ref={imgRef} className={styles.cardImage} src={"/Bag2.jpg"} />
                <Flex
                    className={styles.IconBox}
                >
                    {

                        icons.map((ele, idx) => {
                            return < ProductInfo icon={ele.icon} key={idx} label={ele.label} />
                        })
                    }
                </Flex>
            </Box>
            <Text className={textStyle.cardCategory} mt={"md"}>
                Plates
            </Text>
            <Title className={textStyle.cardTitle} order={4}>
                Amet Busto
            </Title>
            <Text c={"grey"}>
                ₹120.00
            </Text>
        </Flex>
    );
};

export default ProductCard;
