import ProductCard from '@/components/Product/ProductCard.jsx'
import React from 'react'
import { Flex } from "@mantine/core"
import productData from '@/data/productData.json'

const FeaturedProducts = () => {
  // Get the first 3 products from the real data
  const featuredProducts = productData.slice(0, 3);

  return (
    <>
      <Flex wrap={"wrap"} gap={40} justify={"space-evenly"} p={"2rem 5.3rem"} bg={"white"}>
        {featuredProducts.map((product) => (
          <ProductCard 
            key={product.id}
            category={product.category}
            id={product.id}
            price={`$${product.price.toFixed(2)}`}
            img={product.images[0]}
            title={product.title}
            productData={product}
          />
        ))}
      </Flex>
    </>
  )
}

export default FeaturedProducts