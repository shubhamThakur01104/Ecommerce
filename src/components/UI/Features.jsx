import { Box, Flex, Text, Title } from '@mantine/core'
import React from 'react'
import { GoThumbsup } from "react-icons/go";
import { FaTruckFast } from "react-icons/fa6";
import { SiAdguard } from "react-icons/si";

const Features = () => {
    const data = [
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
        {
            icon: <SiAdguard size={20} />,
            title: "Best Warranty",
            details: "Enjoy long-term peace of mind with our industry-leading extended warranty protection."

        }
    ]
    return (
        <>
            <Flex p={"5rem"} bg={"black"} c={"white"} justify={"space-around"}>
                {data.map((ele, index) => {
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
        </>
    )
}

export default Features