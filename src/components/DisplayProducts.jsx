import { Checkbox, Flex, Group, Image, Input, Pagination, Select, Stack, Text, Title } from '@mantine/core'
import { RangeSlider, Box } from '@mantine/core';
import style from "@/styles/priceSlider.module.css"
import { CiSearch } from "react-icons/ci";
import { IoCloseSharp } from "react-icons/io5";
import inputStyle from "@/styles/input.module.css"
import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard';
const belt = "/Belt4.jpg"
const shoes = "/Shoes5.jpg"
const glass = "/Glass6.jpg"
const perfume = "/Perfume7.jpg"
const bag = "/Bag6.jpg"

const DisplayProducts = () => {
    const [price, setPrice] = useState([100, 10000])
    const [search, setSearch] = useState("")
    const [select, setSelect] = useState([])
    const [value, selectValue] = useState(new Map())
    const [page, setPage] = useState(1);
    const productPerPage = 6
    const [perPageProduct, setPerPageProduct] = useState([])
    const [startIndex, setStartIndex] = useState()
    const [lastIndex, setLastIndex] = useState()
    const category = [
        {
            type: "Bags",
            quantity: "20",
        },
        {
            type: "Perfumes",
            quantity: "17",
        },
        {
            type: "Glasses",
            quantity: "23",
        },
        {
            type: "Belts",
            quantity: "34",
        },
        {
            type: "Shoes",
            quantity: "30",
        }
    ]

    const bestProducts = [
        {
            img: shoes,
            title: "Running Shoes",
            price: "₹2,499",
            category: "Shoes"
        },
        {
            img: belt,
            title: "Leather Belt",
            price: "₹1,199",
            category: "Belt"
        },
        {
            img: glass,
            title: "Sunglasses",
            price: "₹899",
            category: "Glasses"
        },
        {
            img: perfume,
            title: "Luxury Perfume",
            price: "₹3,499",
            category: "Perfumes"
        },
        {
            img: bag,
            title: "Travel Backpack",
            price: "₹1,799",
            category: "Bags"
        }
    ];




    const data = [
        <ProductCard key={1} />, <ProductCard key={2} />, <ProductCard key={3} />, <ProductCard key={4} />,
        <ProductCard key={5} />, <ProductCard key={6} />, <ProductCard key={7} />, <ProductCard key={8} />,
        <ProductCard key={9} />, <ProductCard key={10} />, <ProductCard key={11} />, <ProductCard key={12} />,
        <ProductCard key={13} />, <ProductCard key={14} />
    ]

    const total = data.length



    useEffect(() => {
        let newLastPageIndex = productPerPage * page
        let newStartPageIndex = newLastPageIndex - productPerPage

        setLastIndex(newLastPageIndex)
        setStartIndex(newStartPageIndex)

        setPerPageProduct(data.slice(newStartPageIndex, newLastPageIndex))
    }, [page])



    const selectedCategory = (index, category) => {
        selectValue((prev) => {
            const newMap = new Map(prev)

            if (newMap.has(index)) {
                newMap.delete(index)
            }
            else {
                newMap.set(index, category)
            }
            return newMap
        })
    }

    useEffect(() => {
        setSelect(Array.from(value.keys()))
    }, [value])

    return (
        <>
            <Flex p={"5.5rem"} gap={"3rem"} style={{
                minHeight: "110vh",
                width: "100%",
                backgroundColor: "white",
                color: "black"
            }}>
                <Stack w={"20%"} gap={"3rem"}>
                    <Stack>
                        <Title fw={"600"} order={3} size={"md"} ff={"Unbounded"}>Filter by price </Title>
                        <RangeSlider
                            min={100}
                            max={10000}
                            step={100}
                            value={price}
                            onChange={setPrice}
                            classNames={{
                                track: style.track,
                                bar: style.bar,
                                thumb: style.thumb,
                                label: style.label,
                            }}
                        />
                        <Flex c={"grey"} gap={"md"}>
                            <Text c={"gray"}>  Price :</Text>
                            <Text size={"md"} c={"#444444ff"}> ₹{price[0]} - ₹{price[1]} </Text>
                        </Flex>
                    </Stack>
                    <Stack>
                        <Title fw={"600"} size={"md"} order={3} ff={"Unbounded"}>Filter by category </Title>
                        <Flex align={"center"} justify={"space-between"}>
                            <Input placeholder='Find by category' w={"100%"} value={search} onChange={(e) => setSearch(e.target.value)} classNames={{
                                input: inputStyle.inputBox,
                            }}
                                rightSection={!search ? (<CiSearch size={20} color='#4e4e4eff' />) : (<IoCloseSharp size={20} color='#4e4e4eff' style={{
                                    pointerEvents: "auto",
                                    cursor: "pointer"
                                }} onClick={() => setSearch("")} />)
                                }
                            />
                        </Flex>
                        <Stack>
                            <Checkbox.Group
                                defaultValue={[]}
                                label=""
                                size="xs"
                                color={"brown"}
                                value={select}
                            >
                                <Group mt={"xs"} className={inputStyle.category}>
                                    {
                                        category.map((ele, index) => (
                                            <Flex key={index} justify={"space-between"} className={inputStyle.checkBox} align={"center"} w={"100%"} onClick={() => selectedCategory(ele.type, index)}>
                                                <Flex gap={"md"} align={"center"}>
                                                    <Checkbox value={ele.type} size='xs' color={"brown"} />
                                                    <Text className={inputStyle.category}>{ele.type}</Text>
                                                </Flex>
                                                <Text className={inputStyle.quantity}
                                                > {ele.quantity}</Text>

                                            </Flex>

                                        ))
                                    }
                                </Group>


                            </Checkbox.Group>
                        </Stack>

                    </Stack>
                    <Stack>
                        <Title fw={"600"} size={"md"} order={3} ff={"Unbounded"}>Best Selling </Title>
                        {
                            bestProducts.map((ele, index) => (
                                <Flex gap={"md"} key={index} align={"center"} w={"100%"}>
                                    <Image src={ele.img} w={"75px"} h={"75px"} style={{
                                        backgroundPosition: "center",
                                        backgroundSize: "cover",
                                        borderRadius: "10px",
                                        cursor: 'pointer'
                                    }} />
                                    <Stack justify={"space-around"}>
                                        <Title size={"0.8rem"} w={"fit-content"} h={"fit-content"} ff={"Unbounded"} className={inputStyle.title}>{ele.title}</Title>
                                        <Text c={"gray"} size={"0.8rem"}>{ele.price}</Text>
                                    </Stack>
                                </Flex>
                            ))
                        }
                    </Stack>
                </Stack>
                <Stack w={"80%"} pos={"relative"}>
                    <Flex justify={"space-between"} align={"center"}>
                        <Text size={"0.7rem"} c={"gray"} ff={"Unbounded"}>{`SHOWING ${startIndex} - ${lastIndex} of ${total} RESULTS`}</Text>
                        <Select
                            w={"15rem"}
                            placeholder="Pick value"
                            defaultValue="Sort By Price: Low to High"
                            data={['Sort By Latest', 'Sort By Price:Low to High', 'Sort By Price:High to Low']}
                            classNames={{
                                input: inputStyle.inputBox,
                            }}
                            c={"black"}
                        />


                    </Flex>
                    <Flex wrap={"wrap"} justify={"space-around"} p={"3rem 0"} rowGap={"7rem"} mt={"md"} style={{
                        minHeight: "600px"
                    }}>
                        {perPageProduct.map((ele) => (
                            ele
                        ))}
                    </Flex>
                    <Flex
                        align="center"
                        justify="center"
                        h={"object-fit"}
                        left="50%"
                        style={{
                            position: "absolute",
                            left: "50%",
                            transform: "translate(-50%)",
                            bottom: 0
                        }}
                    >
                        <Pagination
                            total={Math.ceil(data.length / productPerPage)}
                            value={page}
                            onChange={setPage}
                            mt="md"
                            style={{ margin: "auto" }}
                        />
                    </Flex>

                </Stack>
            </Flex >
        </>
    )
}

export default DisplayProducts