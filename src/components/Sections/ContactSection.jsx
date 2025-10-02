import { Box, Flex, Text, Title } from '@mantine/core'
import React from 'react'

const ContactSection = () => {
    const contactData = [
        {
            title: "OUR ADDRESS",
            data: [
                "8911 Tanglewood Ave.",
                "Fatehabad",
                "125050"
            ]
        },
        {
            title: "HAVE A QUESTION",
            data: [
                "sonujamal01@gmail.com",
                "johnsonsarari951@gmail.com"
            ]
        },
        {
            title: "Opening hours",
            data: [
                "Mon-Fri 08:00AM – 08:00PM",
                "Sat-Sun 08:00AM – 08:00PM"
            ]
        },
        {
            title: "CALL US",
            data: [
                "95182-36779",
                "93065-61775"
            ]
        }
    ]
    return (
        <>
            <Flex px={"5.3rem"} py={"2rem"}>
                <Flex w={"950px"} justify={"space-between"} wrap={"wrap"} gap={"md"}>
                    {
                        contactData.map((ele, index) => (
                            <Flex direction={"column"} gap={"sm"} w={"400px"} key={index}>
                                <Title order={3} ff={"Unbounded"}>
                                    {ele.title}
                                </Title>
                                <Flex direction={"column"} gap={"0.25rem"}>
                                    {
                                        ele.data.map((des, index) => (
                                            <Text key={index} c={"#6d6d6dff"}>
                                                {des}
                                            </Text>
                                        ))
                                    }

                                </Flex>
                            </Flex>
                        ))
                    }


                </Flex>

            </Flex>
        </>
    )
}

export default ContactSection