"use client"
import { Text, Flex, Title, Input, Textarea } from '@mantine/core';
import React from 'react';
import ButtonComponent from './Button.jsx';
import styles from "@/styles/input.module.css";

const Form = () => {
    return (
        <Flex
            justify="flex-end"
            px="5.3rem"
            w="100%"
            h="120vh"
            style={{
                backgroundImage: "url('/FormBackground.jpg')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover",
            }}
        >
            <Flex
                direction="column"
                py="3rem"
                px="xl"
                gap="xl"
                bdrs="10px"
                w="40%"
                bg="#FAFAFA"
                h="95vh"
                pos="relative"
                top="-10%"
            >
                <Flex direction="column" gap="md">
                    <Title order={1} ff="Unbounded">
                        GET IN TOUCH
                    </Title>
                    <Text>We'd love to hear from you — let's start the conversation!</Text>
                </Flex>

                <Flex direction="column" gap="xl">
                    <Input
                        placeholder="Enter your name"
                        classNames={{ input: styles.inputBox }}
                    />
                    <Input
                        placeholder="Email"
                        classNames={{ input: styles.inputBox }}
                    />
                    <Input
                        placeholder="Subject"
                        classNames={{ input: styles.inputBox }}
                    />
                    <Textarea
                        placeholder="Message"
                        classNames={{ input: styles.inputBox }}
                    />
                    <ButtonComponent data="Send Message" />
                </Flex>
            </Flex>
        </Flex>
    );
};

export default Form;