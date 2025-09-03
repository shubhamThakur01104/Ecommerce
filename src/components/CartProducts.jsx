import { MdDeleteForever } from "react-icons/md";
import IncreaseDecrease from '@/utils/IncreaseDecrease'
import { Box, Divider, Flex, Image, Stack, Text } from '@mantine/core'
import React, { useEffect, useState } from 'react'
const img = '/Perfume6.jpg'
import styles from "@/styles/cart.module.css"


const CartProducts = ({ data }) => {
    return (
        <Stack>

            <Flex w={"100%"} justify={"space-between"} align={"center"}>
                <Flex w={"50%"} gap={"xl"}>
                    <Image src={data.img} w={"75px"} h={"75px"} />
                    <Stack>
                        <Text>
                            {data.name.length > 25 ? data.name.substring(0, 25) + "..." : data.name}
                        </Text>
                        <Text>
                            {data.price}
                        </Text>
                    </Stack>
                </Flex>
                <Flex gap={"5rem"} align={"center"}>
                    <Box ml={"md"}>
                        <IncreaseDecrease />
                    </Box>
                    <Text >{data.price}</Text>
                </Flex>
                <Flex w={"5%"} justify={"center"}>
                    <MdDeleteForever className={styles.delete} size={20} />
                </Flex>
            </Flex>

            <Divider size={"sm"} my={"xs"} variant={"dotted"} />

        </Stack >
    )
}

export default CartProducts