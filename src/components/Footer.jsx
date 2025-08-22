import { Anchor, Box, Flex, Title, Text, Divider } from '@mantine/core'
import React from 'react'
import styles from "../styles/footer.module.css"

const Footer = () => {
    const footerData = [
        {
            title: "Shop",
            links: [
                { name: "Shoes", href: "#shoes" },
                { name: "Perfumes", href: "#perfumes" },
                { name: "Belts", href: "#belts" },
                { name: "Bags", href: "#bags" },
                { name: "Glasses", href: "#glasses" },
            ],
        },
        {
            title: "Useful Links",
            links: [
                { name: "Terms & Policy", href: "#terms" },
                { name: "Refund Policy", href: "#refund" },
                { name: "About Us", href: "#about" },
                { name: "Delivery", href: "#delivery" },
                { name: "Help Center", href: "#help" },
            ],
        },
        {
            title: "Find Us",
            Address: [
                "8911 Tanglewood Ave. Capitol Heights, MD 20743",
                "9306561775, 9518236779",
                "sonujamal01@gmail.com",
                "thejhonstud187@gmail.com",
            ]
        },
        {
            title: "Work Hours",
            time: [
                { day: "Mon-Fri", time: "08:00AM - 08:00PM" },
                { day: "Sat-Sun", time: "09:00AM - 06:00PM" },
            ],
        },
    ];

    return (
        <>
            <Box w={"100%"} h={"1px"} bg={"gray"} />
            <Flex
                px={"5rem"}
                direction={"column"}
                gap={"xl"}
                pt={"xl"}
                pb={"md"}
                w={"100%"}
                bg={"black"}
                className={styles.footerContainer}
            >
                <Flex w={"100%"} direction={"column"} gap={"3rem"}>
                    <Flex justify={"space-around"} wrap="wrap">
                        {footerData.map((ele, index) => (
                            <Flex w={"25%"} key={index} direction={"column"} gap={"md"}>
                                <Title c={"white"} order={4}>
                                    {ele.title}
                                </Title>
                                <Flex direction={"column"} justify={"space-around"}>
                                    {ele.links &&
                                        ele.links.map((link, linkIndex) => (
                                            <Anchor
                                                key={linkIndex}
                                                href={link.href}
                                                className={styles.footerLinks}
                                            >
                                                {link.name}
                                            </Anchor>
                                        ))}
                                    {ele.Address &&
                                        ele.Address.map((add, addIndex) => (
                                            <Text
                                                key={addIndex}
                                                className={styles.footerLinks}
                                            >
                                                {add}
                                            </Text>
                                        ))}
                                    {ele.time &&
                                        ele.time.map((time, timeIndex) => (
                                            <Text
                                                key={timeIndex}
                                                className={styles.footerLinks}
                                            >
                                                {time.time} {time.day}
                                            </Text>
                                        ))}
                                </Flex>
                            </Flex>
                        ))}
                    </Flex>
                </Flex>

                <Flex align={"center"} w={"100%"} gap={10} justify={"center"}>
                    <Divider c={"white"} w={"20%"} />
                    <Text className={styles.footerLine} unstyled={true}>
                        Copyright © 2025 — Designed and Developed by Shubham & Johnson
                    </Text>
                    <Divider c={"white"} w={"20%"} />
                </Flex>
            </Flex>
        </>
    );
};

export default Footer;