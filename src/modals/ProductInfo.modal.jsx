import React, { useState } from 'react'
import styles from "@/styles/image.module.css"
import { Box, Flex, Tooltip, Modal, Image, Stack, Title, Text, Button } from "@mantine/core";
import { useDisclosure } from '@mantine/hooks';
import ImageSlider from '@/components/ImageSlider';
import ButtonComponent from '@/components/Button';
import buttonStyle from "@/styles/quantityHandler.module.css"
import { ImCross } from "react-icons/im";


const productInfo = ({ icon, label }) => {
    const [opened, { open, close }] = useDisclosure(false);
    const [amount, setAmount] = useState(1)

    const clickWorking = () => {
        if (label === "Quick view") {
            open()
        }
        else {
            return
        }
    }

    const decre = (amount) => {
        if (amount <= 1) {
            return
        }
        setAmount((prev) => prev - 1)
    }
    const incre = () => {
        setAmount((prev) => prev + 1)
    }

    return (
        <>
            <Modal opened={opened} onClose={close} size={"75%"} withCloseButton={false} centered styles={{
                body: {
                    padding: 0
                },
            }}>
                <Flex w={"100%"} h={"75vh"}>
                    <Box w={"50%"} >
                        <ImageSlider />
                    </Box>
                    <Stack w={"50%"} justify={"space-around"} bg={"white"} style={{
                        zIndex: "999",
                        padding: "1.5rem",
                    }}>
                        <Flex pos={"relative"}>
                            <Title order={3} ff={"Unbounded"}>Aurelio Premium Blue Leather Bag</Title>

                            <Box w={"fit-content"} h={"fit-content"} mt={"md"} pos={"absolute"} style={{
                                right: "-20px",
                                top: "-20px"
                            }}>
                                <Button style={{
                                    outline: "none",
                                    backgroundColor: "transparent",
                                }} onClick={close}><ImCross color='black' /></Button>
                            </Box>
                        </Flex>
                        <Text c={"#333333ff"} fw={"600"}>₹5,999</Text>
                        <Text c={"#333333ff"}>The Aurelio Premium Blue Leather Bag is designed for both men and women who value luxury, durability, and style. Crafted from 100% genuine top-grain leather, this bag is built to last while maintaining a sleek, modern look. With its spacious interior, soft-touch finish, and elegant blue shade, it is perfect for work, travel, or everyday use.</Text>
                        <Flex justify={"space-between"}>
                            <Flex
                                w={"30%"}
                                align={"center"}
                                justify={"space-around"}
                                direction="row"
                                style={{
                                    border: "1px solid darkorange",
                                    borderRadius: "10px",
                                    padding: "5px"
                                }}
                            >
                                <button
                                    className={buttonStyle.decre}
                                    onClick={() => decre(amount)}
                                >
                                    -
                                </button>

                                <span className={buttonStyle.amount}>
                                    {amount}
                                </span>

                                <button
                                    className={buttonStyle.incre}
                                    onClick={incre}
                                >
                                    +
                                </button>
                            </Flex>
                            <Box w={"65%"}>
                                <ButtonComponent data={"Add To Cart"} width={"100%"} />
                            </Box>

                        </Flex>
                        <Box w={"90%"} m={"0 5%"} size={"0.5rem"} style={{
                            borderBottom: "1px dashed grey",
                        }}>

                        </Box>
                        <ButtonComponent data={"Go to Product Page"} width={"100%"} color={"#D3D3D3"} textColor={"black"} />
                    </Stack>
                </Flex>
            </Modal>

            <Tooltip label={label} offset={12}>
                <Box className={styles.productCard} onClick={clickWorking}>
                    {icon}
                </Box>
            </Tooltip>
        </>
    )
}

export default productInfo

