"use client"

import React, { useEffect, useState } from 'react'
import '@mantine/core/styles.css';
import { Anchor, Box, Flex, Group, Input, Stack, Text, Title } from '@mantine/core';
import ButtonComponent from '@/components/UI/Button.jsx';
import "@/styles/form.module.css"
import Link from 'next/link';



const page = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        contactNo: "",
        password: "",
        confirmPassword: "",
    })
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setTimeout(() => setIsLoaded(true), 500)
    }, [])
    return (
        <Flex>
            <Flex
                pos={"relative"}
                style={{
                    width: "50%",
                    height: "100vh",
                    background: "linear-gradient(to top, rgba(255, 0, 0, 1) 20%, rgba(255, 106, 0, 1) 80%)",
                    borderRadius: "0 75% 0 0",
                    overflow: "hidden",
                    transition: "all 1s ease-in-out"
                }}
            >
                {/* Animated background elements */}
                <Box
                    style={{
                        position: 'absolute',
                        top: '20%',
                        left: '10%',
                        width: '100px',
                        height: '100px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '50%',
                        animation: isLoaded ? 'float 3s ease-in-out infinite' : 'none',
                        animationDelay: '1s',
                    }}
                />
                <Title order={1} ff={"Unbounded"} c={"white"} pos={"absolute"} bottom={"40%"} left={isLoaded ? "20%" : "-100%"} style={{
                    transition: "all 1s ease-in-out"
                }}>Welcome</Title>
                <Box
                    style={{
                        position: 'absolute',
                        bottom: '35%',
                        left: '20%',
                        width: isLoaded ? '200px' : '0px',
                        height: '3px',
                        background: 'linear-gradient(90deg, transparent 0%, white 50%, transparent 100%)',
                        transition: 'width 1s ease-out',
                        transitionDelay: '1.5s',
                    }} />
            </Flex>

            <Flex p={" 5rem 5.3rem"} w={"50%"} h={"100vh"} justify='center' align='center'>
                <Stack w={"400px"} gap={"xl"} mt={"xl"} style={{
                    transform: `scale(${isLoaded ? 1 : 0})`,
                    transition: "all 1s ease-in-out"
                }}>
                    <Input type={"email"} placeholder={"Email"} />
                    <Input type='password' placeholder={"Password"} />
                    <Flex align={"center"} justify={"space-between"}>
                        <ButtonComponent data={"Login"} color={"red"} />
                        <Flex gap={"sm"}>
                            <Text size="sm" c="dimmed">
                                Create an account?
                            </Text>
                            <Link href="signup" size="sm" fw={500} style={{
                                textDecoration: "none"
                            }}>
                                Sign Up
                            </Link>
                        </Flex>
                    </Flex>
                </Stack>
            </Flex>

        </Flex>
    )
}

export default page