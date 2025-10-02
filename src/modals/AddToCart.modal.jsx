"use client"
import { Box, Divider, Drawer, Flex, Image, ScrollArea, Stack, Text, Title, Loader } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import React, { useState } from 'react'
import { RiHandbagLine } from 'react-icons/ri'
import { RxCross1 } from "react-icons/rx";
import { MdDeleteOutline } from "react-icons/md";
import IncreaseDecrease from '@/utils/IncreaseDecrease.jsx';
import ButtonComponent from '@/components/UI/Button.jsx';
import Link from 'next/link'
import { useSelector, useDispatch } from 'react-redux';
import { deleteFromCart, updateQuantity } from '@/store/slices/cartSlice.js';

const AddToCart = ({ productDescription, fontColor }) => {
    const [isHovered, setIsHovered] = useState(false)
    const [opened, { open, close }] = useDisclosure(false);
    const dispatch = useDispatch();
    const [loadingItems, setLoadingItems] = useState({});

    // Get cart data from Redux store
    const cartItems = useSelector((state) => state.cart.items);
    const totalAmount = useSelector((state) => state.cart.totalPrice);

    const handleRemoveItem = (id) => {
        setLoadingItems(prev => ({ ...prev, [id]: true }));
        dispatch(deleteFromCart(id));
        // Reset loading state after a short delay to show loading indicator
        setTimeout(() => {
            setLoadingItems(prev => ({ ...prev, [id]: false }));
        }, 500);
    };

    const handleQuantityChange = (id, newQuantity) => {
        if (newQuantity >= 1) {
            setLoadingItems(prev => ({ ...prev, [id]: true }));
            dispatch(updateQuantity({ id, quantity: newQuantity }));
            // Reset loading state after a short delay to show loading indicator
            setTimeout(() => {
                setLoadingItems(prev => ({ ...prev, [id]: false }));
            }, 500);
        }
    };

    return (
        <>
            <Drawer opened={opened} onClose={close} position='right' size={"30rem"} withCloseButton={false} style={{
                color: "black",
            }}>
                <Stack p={"md"} gap={"1.8rem"}>
                    <Flex justify={"space-between"} align={"center"} >
                        <Title order={5} c={"#3F4245"}>Shopping cart</Title>

                        <RxCross1 color={"#3F4245"} size={20} onClick={close} onMouseLeave={() => setIsHovered(false)} onMouseEnter={() => setIsHovered(true)} style={
                            isHovered ? {
                                cursor: "pointer",
                                transform: "rotate(180deg)",
                                transition: "all 1s ease-in-out"
                            } : {
                                transform: "rotate(0)",
                                transition: "all 1s ease-in-out",
                            }
                        } />

                    </Flex>
                    {
                        cartItems.length <= 0 ? <Text size='md'>
                            No product in the cart.
                        </Text> :
                            <ScrollArea.Autosize h={"60vh"} scrollbarSize={0} style={{
                                overflow: "hidden",

                            }}>{
                                    cartItems.map((ele, index) => (
                                        <Stack mb={"2rem"} key={ele.id}>
                                            <Flex align={"center"} justify={"space-between"}>
                                                <Flex align={"center"} >
                                                    <Image w={"80px"} h={"80px"} src={ele.images[0]} alt={ele.name} style={{
                                                        backgroundPosition: "center",
                                                        backgroundSize: "cover",
                                                    }} />
                                                    <Stack mx={"md"} w={"175px"}>
                                                        <Text c="black">
                                                            {ele.name.length > 20 ? ele.name.slice(0, 20) + "..." : ele.name}
                                                        </Text>

                                                        <Flex align={"center"} justify={"space-between"} >
                                                            <IncreaseDecrease
                                                                width={"fit-content"}
                                                                initialValue={ele.quantity}
                                                                onQuantityChange={(newQuantity) => handleQuantityChange(ele.id, newQuantity)}
                                                                disabled={loadingItems[ele.id]}
                                                            />
                                                            <Text c={"black"}>${ele.price}</Text>
                                                        </Flex>
                                                    </Stack>
                                                </Flex>
                                                <Box>
                                                    {loadingItems[ele.id] ? (
                                                        <Loader size="xs" color="black" />
                                                    ) : (
                                                        <MdDeleteOutline
                                                            size={20}
                                                            onClick={() => handleRemoveItem(ele.id)}
                                                            style={{ cursor: 'pointer' }}
                                                        />
                                                    )}
                                                </Box>
                                            </Flex>
                                            {loadingItems[ele.id] && (
                                                <Flex justify="center" mt="xs">
                                                    <Loader size="xs" color="black" />
                                                </Flex>
                                            )}
                                        </Stack>
                                    ))}
                            </ScrollArea.Autosize>
                    }
                    <Stack pos={"absolute"} bottom={"1.5rem"}>
                        < Divider />
                        <Flex justify={"space-between"} align={"center"}>
                            <Text size='sm' fw={"600"} c={"black"}>SUBTOTAL:</Text>
                            <Text size='sm' fw={"600"} c={"black"}>${totalAmount.toFixed(2)}</Text>
                        </Flex>
                        <Flex justify={"space-between"} gap={"7rem"}>
                            <Link href={"/cart"}>
                                <ButtonComponent data={"View Cart"} color={"darkred"} size={"xl"} />
                            </Link>
                            <Link href={"/checkout"}>
                                <ButtonComponent data={"Checkout"} color={"darkred"} size={"xl"} />
                            </Link>
                        </Flex>
                    </Stack>

                </Stack>

            </Drawer>
            <Box
                style={{
                    color: productDescription ?
                        (isHovered ? "darkred" : fontColor) :
                        (isHovered ? "red" : "white"), textDecoration: "none",
                    cursor: "pointer",
                    position: "relative",
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={open}
            >
                <RiHandbagLine size={20} />
                {cartItems.length > 0 && (
                    <span style={{
                        position: 'absolute',
                        top: '-8px',
                        right: '-15px',
                        background: 'red',
                        color: 'white',
                        borderRadius: '50%',
                        width: '18px',
                        height: '18px',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10
                    }}>
                        {cartItems.length}
                    </span>
                )}
            </Box>
        </>
    )
}

export default AddToCart