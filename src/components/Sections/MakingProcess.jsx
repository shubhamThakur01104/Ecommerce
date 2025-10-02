import Sourcing from '@/components/UI/Sourcing.jsx'
import { Box, Flex, Title, Stack } from '@mantine/core'
import React from 'react'


const MakingProcess = () => {
    const pages = [
        {
            page: "sourcing",
            img: "/Leather.jpg"
        },
        {
            page: "packaging",
            img: "/Packaging.jpg"
        },
        {
            page: "delivery",
            img: "/Delivery.jpg"
        }]
    return ( 
        <Flex direction="column" align="center" gap="md" pt="xl">
            <Title order={6} style={{ fontFamily: "Unbounded", color: "red" }}>
                Behind the Scenes
            </Title>
            <Title order={1} style={{ fontFamily: "Unbounded" }}>
                How We Bring Products to You
            </Title>

            <Box w={"100%"} h={"auto"}>
                {
                    pages.map((ele, index) => {
                        if (index % 2 === 0) {
                            return <Sourcing img={ele.img} bg="#e2e2e2" page={ele.page} />
                        }
                        else {
                            return <Sourcing img={ele.img} fc={true} bg="black" reverse={true} page={ele.page} />

                        }
                    })
                }
            </Box>
        </Flex>
    )
}

export default MakingProcess
