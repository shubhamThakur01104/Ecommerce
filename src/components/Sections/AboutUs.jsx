import { Flex, Image, Text, Title, Box } from '@mantine/core'
import React from 'react'
import { SiAdguard } from "react-icons/si";
import { FaHandHoldingUsd } from "react-icons/fa";
import { MdLockClock } from "react-icons/md";
import { FaUserFriends } from "react-icons/fa";
import { BiSolidShoppingBags } from "react-icons/bi";
import CountingNumbers from '@/utils/CountingNumbers.utils';

const AboutUs = () => {



    const aboutIcon = [
        {
            icon: <FaHandHoldingUsd />,
            des: "100% handmade"
        },
        {
            icon: <SiAdguard />,
            des: "100% safe and secure"
        }
    ]
    return (
        <>
            <Flex direction={"column"} px={"5.3rem"} py={"xl"} gap={"md"}>
                <Text size='0.9rem' c={"red"} fw={"700"}>
                    WHAT'S NEW
                </Text>
                <Title order={1} ff={"Unbounded"}>
                    Empowering Connections Between People, Products, and Possibilities Through Innovation and Trust
                </Title>
                <Flex justify={"space-between"}>
                    <Flex direction={"column"} w={"40%"} gap={"md"}>
                        <Title order={4} ta={"start"} fw={"800"} ff={"Unbounded"}>
                            THE PROCESS
                        </Title>
                        <Text ff={"Unbounded"} size='0.95rem' c={"gray"} lh={"md"}>
                            At Naptol, our process begins with understanding your needs. We carefully research, curate, and verify products and services to ensure quality and reliability. Every step is guided by transparency, innovation, and attention to detail, ensuring you get nothing but the best.
                        </Text>
                        <Text ff={"Unbounded"} size='0.95rem' c={"gray"} lh={"md"}>
                            Once we’ve matched you with the right solutions, we focus on delivering a smooth, secure, and satisfying experience. From easy navigation to quick support, our process is designed to save time, build trust, and create lasting connections with our customers.
                        </Text>
                    </Flex>
                    <Flex direction={"column"} w={"40%"} gap={"md"}>
                        <Title order={4} ta={"start"} fw={"800"} ff={"Unbounded"}>
                            Quality
                        </Title>
                        <Text size='0.95rem' c={"gray"} lh={"md"}>
                            Quality is at the heart of everything we do at Naptol. Every product we feature is handpicked after a thorough evaluation process, ensuring it meets our high standards for durability, performance, and value. We partner only with trusted brands and verified sellers to maintain consistent excellence.
                        </Text>
                        <Flex justify={"space-around"} mt={"xl"}>
                            <Flex align={"center"} gap={"md"}>
                                <SiAdguard size={40} style={{
                                    color: "#888888ff"
                                }} />
                                <Flex direction={"column"}>
                                    <Text fw={"700"}>
                                        100%
                                    </Text>
                                    <Text style={{
                                        color: "#888888ff"
                                    }} >
                                        safe and secure
                                    </Text>
                                </Flex>
                            </Flex>
                            <Flex align={"center"} gap={"md"}>
                                <FaHandHoldingUsd size={40} style={{
                                    color: "#888888ff"
                                }} />
                                <Flex direction={"column"}>
                                    <Text fw={"700"}>
                                        100%
                                    </Text>
                                    <Text style={{
                                        color: "#888888ff"
                                    }} >
                                        handmade
                                    </Text>
                                </Flex>
                            </Flex>

                        </Flex>
                    </Flex>
                </Flex>
            </Flex>

            <video
                src="/Video1.mp4"
                autoPlay
                muted
                loop
                playsInline
                style={{
                    width: "100%",
                    height: "100vh",
                    objectFit: "cover",
                    padding:"2rem 5.5rem",
                    border:"none"
                }}
            />


            <Flex px={"5.3rem"} py={"3rem"} gap={"10%"} w={"100%"}>
                <Box w={"35%"} h={"400px"} style={{
                    borderRadius: "10px",
                    backgroundImage: "url('/Glass2.jpg')",
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                }} >
                </Box>
                <Flex wrap={"wrap"} w={"50%"} h={"400px"} justify={"space-between"}>
                    <Flex direction={"column"} gap={"sm"} mb={"4rem"}>
                        <Flex align={"center"} gap={"md"}>
                            <Box
                                w={"50px"}
                                h={"50px"}
                                style={{
                                    backgroundImage: "url('/experience.png')",
                                    backgroundPosition: "center",
                                    backgroundSize: "cover"
                                }}
                            >

                            </Box>
                            <CountingNumbers value={"20"} />
                        </Flex>
                        <Title order={4} ff={"Unbounded"}>
                            Years of experience
                        </Title>
                        <Text ff={"Unbounded"} style={{
                            fontSize: "0.8rem",
                            width: "fit-content",
                            color: "gray"

                        }}>
                            Delivering excellence with 20+ years <br /> of trusted experience.
                        </Text>
                    </Flex>
                    <Flex direction={"column"} gap={"sm"} mb={"4rem"}>
                        <Flex align={"center"} gap={"md"}>
                            <Box
                                w={"50px"}
                                h={"50px"}
                                style={{
                                    backgroundImage: "url('/happyClients.png')",
                                    backgroundPosition: "center",
                                    backgroundSize: "cover"
                                }}
                            >

                            </Box>
                            <CountingNumbers value={"25"} suff={"k"} />
                        </Flex>
                        <Title order={4} ff={"Unbounded"}>
                            Happy Clients
                        </Title>
                        <Text ff={"Unbounded"} style={{
                            fontSize: "0.8rem",
                            width: "fit-content",
                            color: "gray"
                        }}>
                            Trusted by thousands of happy <br /> clients worldwide.
                        </Text>
                    </Flex>
                    <Flex direction={"column"} gap={"sm"}>
                        <Flex align={"center"} gap={"md"}>
                            <Box
                                w={"50px"}
                                h={"50px"}
                                style={{
                                    backgroundImage: "url('/custom.png')",
                                    backgroundPosition: "center",
                                    backgroundSize: "cover"
                                }}
                            >

                            </Box>
                            <CountingNumbers value={"300"} />
                        </Flex>
                        <Title order={4} ff={"Unbounded"}>
                            Custom Designs
                        </Title>
                        <Text ff={"Unbounded"} style={{
                            fontSize: "0.8rem",
                            width: "fit-content",
                            color: "gray",
                        }}>
                            Unique custom designs tailored just <br /> for you.
                        </Text>
                    </Flex>
                    <Flex direction={"column"} gap={"sm"}>
                        <Flex align={"center"} gap={"md"}>
                            <Box
                                w={"50px"}
                                h={"50px"}
                                style={{
                                    backgroundImage: "url('/luxury.png')",
                                    backgroundPosition: "center",
                                    backgroundSize: "cover"
                                }}
                            >

                            </Box>
                            <CountingNumbers value={"500"} />
                        </Flex>
                        <Title order={4} ff={"Unbounded"}>
                            Luxury Items
                        </Title>
                        <Text ff={"Unbounded"} style={{
                            fontSize: "0.8rem",
                            width: "fit-content",
                            color: "gray"
                        }}>
                            Premium luxury items crafted for <br /> an elite experience.
                        </Text>
                    </Flex>


                </Flex>
            </Flex>
        </>
    )
}

export default AboutUs