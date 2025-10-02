"use client";

import React, { useEffect, useState } from "react";
import "@mantine/core/styles.css";
import {
    Box,
    Flex,
    Input,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import ButtonComponent from "@/components/UI/Button.jsx";
import "@/styles/form.module.css";
import { useForm } from "@mantine/form";
import Link from "next/link";
import { useFormik } from "formik";

const Page = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        contactNo: ""
    })

    const initialValues = {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        contactNo: ""
    }

    const { values, errors, handleSubmit, touched, handleBlur, handleChange } = useFormik({
        initialValues: initialValues,
        onSubmit: (values) => {
            console.log("formik")

        }
    })


    const handelFormChange = (event) => {
        const { name, value } = event.target
        setForm((prev) => ({
            ...prev,
            [name]: value
        })
        )
    }

    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const formSubmit = () => {
        try {
            if (validateEmail(form.email)) {

            }
        }
        catch (error) {
            throw error
        }

    }

    useEffect(() => {
        setTimeout(() => setIsLoaded(true), 500);
    }, []);

    return (
        <Flex>
            {/* LEFT FORM SECTION */}
            <Flex m={"5rem 5.3rem"} w={"50%"} align={"center"} justify={"center"}>
                <Stack
                    w={"400px"}
                    gap={"xl"}
                    mt={"xl"}
                    style={{
                        transform: `scale(${isLoaded ? 1 : 0})`,
                        transition: "all 1s ease-in-out",
                    }}
                >
                    <Flex justify={"space-between"} mb="md">
                        <Input
                            w={"48%"}
                            required
                            placeholder="First Name"
                            name="firstName"
                            value={values.firstName}
                            onChange={handleChange}
                            onBlur={handleBlur}

                        />
                        <Input
                            w={"48%"}
                            required
                            placeholder="Last Name"
                            name="lastName"
                            value={values.lastName}
                            onChange={handleChange}
                            onBlur={handleBlur}

                        />
                    </Flex>

                    <Input
                        type="email"
                        required
                        placeholder="Email"
                        mb="sm"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}

                    />
                    <Input
                        type="number"
                        required
                        placeholder="Contact No."
                        mb="sm"
                        value={values.contactNo}
                        name="contactNo"
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    <Input
                        type="password"
                        required
                        placeholder="Password"
                        mb="sm"
                        value={values.password}
                        name="password"
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    <Input
                        type="password"
                        required
                        placeholder="Confirm Password"
                        mb="sm"
                        name="confirmPassword"
                        value={values.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />

                    <Flex align={"center"} justify={"space-between"} mt="md">
                        <ButtonComponent data={"Sign Up"} color={"red"} onClick={handleSubmit} />
                        <Flex gap={"sm"}>
                            <Text size="sm" c="dimmed">
                                Already have an account?
                            </Text>
                            <Link
                                href="/login"
                                style={{
                                    textDecoration: "none",
                                }}
                            >
                                Login
                            </Link>
                        </Flex>
                    </Flex>
                </Stack>
            </Flex>

            {/* RIGHT ANIMATED SECTION */}
            <Flex
                pos={"relative"}
                style={{
                    width: "50%",
                    height: "100vh",
                    background:
                        "linear-gradient(to top, rgba(255, 0, 0, 1) 20%, rgba(255, 106, 0, 1) 80%)",
                    borderRadius: "75% 0 0 0",
                    overflow: "hidden",
                }}
            >
                <Box
                    style={{
                        position: "absolute",
                        top: "20%",
                        right: "10%",
                        width: "100px",
                        height: "100px",
                        background: "rgba(255, 255, 255, 0.1)",
                        borderRadius: "50%",
                        animation: isLoaded ? "float 3s ease-in-out infinite" : "none",
                        animationDelay: "1s",
                    }}
                />
                <Title
                    order={1}
                    ff={"Unbounded"}
                    c={"white"}
                    pos={"absolute"}
                    bottom={"40%"}
                    right={isLoaded ? "40%" : "-100%"}
                    style={{
                        transition: "all 1s ease-in-out",
                    }}
                >
                    Join with us
                </Title>
                <Box
                    style={{
                        position: "absolute",
                        bottom: "35%",
                        left: "20%",
                        width: isLoaded ? "200px" : "0px",
                        height: "3px",
                        background:
                            "linear-gradient(90deg, transparent 0%, white 50%, transparent 100%)",
                        transition: "width 1s ease-out",
                        transitionDelay: "1.5s",
                    }}
                />
            </Flex>
        </Flex>
    );
};

export default Page;
