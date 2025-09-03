'use client';

import { Box, Flex, Text, Title } from '@mantine/core';
import React from 'react';

const FutureProducts = () => {
    return (
        <Flex p="5rem 0 0" direction="column" gap="xl" bg={"white"}>
            <Text p="0 5.3rem" c="red" size="0.8rem">
                WHAT'S NEW
            </Text>
            <Title ff="Unbounded" p="0 5.3rem" order={1} c={"black"}>
                NEW COLLECTION
            </Title>

            <video
                style={{
                    cursor: 'none',
                    width: '100%',
                    maxHeight: '90vh',
                    objectFit: 'cover',
                    position: 'relative',
                }}
                src="/PerfumeVideo1.mp4"
                autoPlay
                muted
                loop
                playsInline
            />
        </Flex>
    );
};

export default FutureProducts;
