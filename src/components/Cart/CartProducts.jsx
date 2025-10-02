import { MdDeleteForever } from "react-icons/md";
import IncreaseDecrease from '@/utils/IncreaseDecrease.jsx'
import { Box, Divider, Flex, Image, Stack, Text, Loader } from '@mantine/core'
import React, { useState } from 'react'
import styles from "@/styles/cart.module.css"
import { useDispatch } from 'react-redux';
import { deleteFromCart, updateQuantity } from '@/store/slices/cartSlice.js';

const CartProducts = ({ data }) => {
    const dispatch = useDispatch();
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [updateLoading, setUpdateLoading] = useState(false);

    const handleDeleteItem = () => {
        setDeleteLoading(true);
        dispatch(deleteFromCart(data.id));
        // Reset loading state after a short delay to show loading indicator
        setTimeout(() => {
            setDeleteLoading(false);
        }, 500);
    };

    const handleQuantityChange = (newQuantity) => {
        if (newQuantity >= 1) {
            setUpdateLoading(true);
            dispatch(updateQuantity({ id: data.id, quantity: newQuantity }));
            // Reset loading state after a short delay to show loading indicator
            setTimeout(() => {
                setUpdateLoading(false);
            }, 500);
        }
    };

    return (
        <Stack>
            <Flex w={"100%"} justify={"space-between"} align={"center"}>
                <Flex w={"50%"} gap={"xl"}>
                    <Image src={data.images[0]} w={"75px"} h={"75px"} />
                    <Stack>
                        <Text>
                            {data.name.length > 25 ? data.name.substring(0, 25) + "..." : data.name}
                        </Text>
                        <Text>
                            ${data.price}
                        </Text>
                    </Stack>
                </Flex>
                <Flex gap={"5rem"} align={"center"}>
                    <Box ml={"md"}>
                        <IncreaseDecrease
                            width={"100%"}
                            initialValue={data.quantity}
                            onQuantityChange={handleQuantityChange}
                            disabled={updateLoading}
                        />
                        {updateLoading && (
                            <Flex justify="center" mt="xs">
                                <Loader size="xs" color="black" />
                            </Flex>
                        )}
                    </Box>
                    <Text>${(data.price * data.quantity).toFixed(2)}</Text>
                </Flex>
                <Flex w={"5%"} justify={"center"}>
                    {deleteLoading ? (
                        <Loader size="xs" color="black" />
                    ) : (
                        <MdDeleteForever
                            className={styles.delete}
                            size={20}
                            onClick={handleDeleteItem}
                            style={{ cursor: 'pointer' }}
                        />
                    )}
                </Flex>
            </Flex>
            <Divider size={"sm"} my={"xs"} variant={"dotted"} />
        </Stack>
    )
}

export default CartProducts