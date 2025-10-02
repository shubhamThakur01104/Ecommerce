import { Checkbox, Flex, Group, Image, Input, Pagination, Select, Stack, Text, Title, Loader } from '@mantine/core'
import { RangeSlider, Box } from '@mantine/core';
import style from "@/styles/priceSlider.module.css"
import { CiSearch } from "react-icons/ci";
import { IoCloseSharp } from "react-icons/io5";
import inputStyle from "@/styles/input.module.css"
import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard.jsx';
import productData from '@/data/productData.json';
import { useParams } from 'next/navigation'; // Import useParams hook
import Link from 'next/link'; // Import Link component

const DisplayProducts = () => {
    const params = useParams(); // Get params from URL
    const [price, setPrice] = useState([0, 1000])
    const [search, setSearch] = useState("")
    const [select, setSelect] = useState([])
    const [page, setPage] = useState(1);
    const productPerPage = 6
    const [perPageProduct, setPerPageProduct] = useState([])
    const [startIndex, setStartIndex] = useState()
    const [lastIndex, setLastIndex] = useState()
    const [filteredData, setFilteredData] = useState([])
    const [category, setCategory] = useState([])
    const [sortOption, setSortOption] = useState("")
    const [loading, setLoading] = useState(true) // Add loading state
    const [pageLoading, setPageLoading] = useState(false) // Add page loading state

    // Get all unique categories with product counts
    const calculateCategories = () => {
        // Get all unique categories
        const uniqueCategories = [...new Set(productData.map(item => item.category))]
            .map(cat => {
                // Count all products in this category from the entire dataset
                const count = productData.filter(item => 
                    item.category === cat
                ).length;
                
                return {
                    type: cat,
                    quantity: count.toString()
                };
            });
        
        return uniqueCategories;
    };

    // Initialize categories when component loads
    useEffect(() => {
        // Simulate API loading delay
        setLoading(true);
        const timer = setTimeout(() => {
            setCategory(calculateCategories());
            setLoading(false);
        }, 800);
        
        return () => clearTimeout(timer);
    }, []);

    // Convert raw product data to the format we use in our component
    const data = productData.map(item => ({
        id: item.id,
        price: `${item.price.toFixed(2)}`,
        title: item.title,
        category: item.category,
        img: item.images[0] // Use the first image
    }));

    // Get 5 best selling products (first 5 in the list)
    const bestProducts = data.slice(0, 5);

    // Filter and sort products whenever filters or sort options change
    useEffect(() => {
        // Get category from URL params if we're on a category page
        const categoryFromUrl = params?.subCategory;
        
        // Format category name to match our data (capitalize first letter)
        let formattedCategory = null;
        if (categoryFromUrl) {
            formattedCategory = categoryFromUrl.charAt(0).toUpperCase() + categoryFromUrl.slice(1);
        }

        // Start with all products
        let result = [...data];

        // Filter by category from URL if present
        if (formattedCategory) {
            result = result.filter(item => item.category === formattedCategory);
        }

        // Filter by manually selected categories
        if (select.length > 0) {
            result = result.filter(item => select.includes(item.category));
        }

        // Filter by price range
        result = result.filter(item => {
            const itemPrice = parseFloat(item.price.replace('$', '').replace(',', ''));
            return itemPrice >= price[0] && itemPrice <= price[1];
        });

        // Sort products based on selected option
        if (sortOption === "Sort By Price:Low to High") {
            result.sort((a, b) => {
                const priceA = parseFloat(a.price.replace('$', '').replace(',', ''));
                const priceB = parseFloat(b.price.replace('$', '').replace(',', ''));
                return priceA - priceB;
            });
        } else if (sortOption === "Sort By Price:High to Low") {
            result.sort((a, b) => {
                const priceA = parseFloat(a.price.replace('$', '').replace(',', ''));
                const priceB = parseFloat(b.price.replace('$', '').replace(',', ''));
                return priceB - priceA;
            });
        } else if (sortOption === "Sort By Latest") {
            // Sort by ID (newer products have higher IDs)
            result.sort((a, b) => b.id - a.id);
        }
        
        // Save filtered and sorted products
        setFilteredData(result);
    }, [select, price, sortOption, params]); // Re-run when filters, sort option, or URL params change

    // Update pagination when page or filtered data changes
    useEffect(() => {
        // Show page loading indicator when changing pages
        if (!loading) {
            setPageLoading(true);
            const timer = setTimeout(() => {
                const newLastPageIndex = productPerPage * page
                const newStartPageIndex = newLastPageIndex - productPerPage

                setLastIndex(newLastPageIndex)
                setStartIndex(newStartPageIndex)

                setPerPageProduct(filteredData.slice(newStartPageIndex, newLastPageIndex))
                setPageLoading(false);
            }, 1000); // 1 second delay to simulate loading
            
            return () => clearTimeout(timer);
        }
    }, [page, filteredData, loading])

    // Handle category selection/deselection
    const toggleCategory = (categoryType) => {
        setSelect(prev => {
            if (prev.includes(categoryType)) {
                // If category is already selected, remove it
                return prev.filter(cat => cat !== categoryType)
            } else {
                // If category is not selected, add it
                return [...prev, categoryType]
            }
        })
    }

    const total = filteredData.length

    // Show loader when initial loading
    if (loading) {
        return (
            <Flex p={"5.5rem"} justify="center" align="center" style={{ minHeight: "100vh", width: "100%" }}>
                <Loader size="md" color="black" />
            </Flex>
        );
    }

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
                            min={0}
                            max={1000}
                            step={10}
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
                            <Text size={"md"} c={"#444444ff"}> ${price[0]} - ${price[1]} </Text>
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
                                            <Flex key={index} justify={"space-between"} className={inputStyle.checkBox} align={"center"} w={"100%"} onClick={() => toggleCategory(ele.type)}>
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
                                    <Link href={`/product/${ele.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <Image src={ele.img} w={"75px"} h={"75px"} style={{
                                            backgroundPosition: "center",
                                            backgroundSize: "cover",
                                            borderRadius: "10px",
                                            cursor: 'pointer'
                                        }} />
                                    </Link>
                                    <Stack justify={"space-around"}>
                                        <Link href={`/product/${ele.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                            <Title size={"0.8rem"} w={"fit-content"} h={"fit-content"} ff={"Unbounded"} className={inputStyle.title}>{ele.title}</Title>
                                        </Link>
                                        <Text c={"gray"} size={"0.8rem"}>{ele.price}</Text>
                                    </Stack>
                                </Flex>
                            ))
                        }
                    </Stack>
                </Stack>
                <Stack w={"80%"} pos={"relative"}>
                    <Flex justify={"space-between"} align={"center"}>
                        <Text size={"0.7rem"} c={"gray"} ff={"Unbounded"}>{`SHOWING ${startIndex || 0} - ${lastIndex || 0} of ${total} RESULTS`}</Text>
                        <Select
                            w={"15rem"}
                            placeholder="Pick value"
                            value={sortOption}
                            onChange={setSortOption}
                            data={['Sort By Latest', 'Sort By Price:Low to High', 'Sort By Price:High to Low']}
                            classNames={{
                                input: inputStyle.inputBox,
                            }}
                            c={"black"}
                        />


                    </Flex>
                    {/* Show loader when changing pages */}
                    {pageLoading ? (
                        <Flex justify="center" align="center" p={"3rem 0"} style={{ minHeight: "600px" }}>
                            <Loader size="md" color="black" />
                        </Flex>
                    ) : (
                        <Flex wrap={"wrap"} justify={"space-around"} p={"3rem 0"} rowGap={"7rem"} mt={"md"} style={{
                            minHeight: "600px"
                        }}>
                            {perPageProduct.map((ele, index) => {
                                // Find the full product data for this item
                                const fullProductData = productData.find(product => product.id === ele.id);
                                
                                return (
                                    <ProductCard 
                                        key={ele.id} 
                                        id={ele.id} 
                                        img={ele.img} 
                                        title={ele.title} 
                                        category={ele.category} 
                                        price={ele.price} 
                                        productData={fullProductData}
                                    />
                                );
                            })}
                        </Flex>
                    )}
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
                            color='darkred'
                            total={Math.ceil(filteredData.length / productPerPage)}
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