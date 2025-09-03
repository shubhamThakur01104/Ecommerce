import ProductCard from '@/components/ProductCard'
import React from 'react'
import { Flex } from "@mantine/core"

const FeaturedProducts = () => {
  return (
    <>
      <Flex wrap={"wrap"} gap={40} justify={"space-evenly"} p={"2rem 5.3rem"} bg={"white"}>
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </Flex>
    </>
  )
}

export default FeaturedProducts