import { Flex, Text, Box } from '@mantine/core'
import React from 'react'

const ContactDescription = () => {
    return (
        <Box
            style={{
                background: "#ffffff",
                minHeight: "80vh",
                fontFamily: "'Unbounded', sans-serif",
            }}
        >
            <Flex
                direction="column"
                gap="2rem"
                p="5.3rem"
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto"
                }}
            >
                {/* First Row */}
                <Flex
                    justify="space-between"
                    gap="3rem"
                    style={{
                        "@media (max-width: 768px)": {
                            flexDirection: "column"
                        }
                    }}
                >
                    <Text
                        size="md"
                        style={{
                            color: "#000000",
                            lineHeight: 1.7,
                            fontSize: "16px",
                            fontFamily: "'Unbounded', sans-serif",
                            fontWeight: 300,
                            textAlign: "left",
                            flex: 1
                        }}
                    >
                        At naptol, we believe that great products deserve exceptional customer service. Whether you have a question about our shoes, glasses, belts, bags, or perfumes, need help placing an order, or want to track your delivery, we're here to assist you every step of the way.
                    </Text>

                    <Text
                        size="md"
                        style={{
                            color: "#000000",
                            lineHeight: 1.7,
                            fontSize: "16px",
                            fontFamily: "'Unbounded', sans-serif",
                            fontWeight: 300,
                            textAlign: "left",
                            flex: 1
                        }}
                    >
                        Our customer support team is passionate about ensuring your shopping experience is smooth, enjoyable, and completely satisfying. If you need guidance in selecting the right size, understanding product features, or finding the perfect accessory to match your style, we're just a message away.
                    </Text>
                </Flex>

                {/* Second Row */}
                <Flex
                    justify="space-between"
                    gap="3rem"
                    style={{
                        "@media (max-width: 768px)": {
                            flexDirection: "column"
                        }
                    }}
                >
                    <Text
                        size="md"
                        style={{
                            color: "#000000",
                            lineHeight: 1.7,
                            fontSize: "16px",
                            fontFamily: "'Unbounded', sans-serif",
                            fontWeight: 300,
                            textAlign: "left",
                            flex: 1
                        }}
                    >
                        You can reach out to us through the Contact Form on this page, and we'll respond as quickly as possible—usually within 24 hours. For urgent queries, we recommend using our provided phone number or sending us a direct email, so we can assist you without delay.
                    </Text>

                    <Text
                        size="md"
                        style={{
                            color: "#000000",
                            lineHeight: 1.7,
                            fontSize: "16px",
                            fontFamily: "'Unbounded', sans-serif",
                            fontWeight: 300,
                            textAlign: "left",
                            flex: 1
                        }}
                    >
                        Our promise is simple: your satisfaction is our priority. From resolving issues to answering your queries, we aim to make every interaction friendly, professional, and helpful.
                    </Text>
                </Flex>
            </Flex>
        </Box>
    )
}

export default ContactDescription