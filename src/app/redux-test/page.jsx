"use client";

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToFavorites, removeFromFavorites } from '@/store/slices/favoritesSlice.js';
import { Box, Button, Flex, Title, Text } from '@mantine/core';
import Navbar from '@/components/Layout/Navbar.jsx';
import Footer from '@/components/Layout/Footer.jsx';
import Features from '@/components/UI/Features.jsx';

const ReduxTestPage = () => {
    const dispatch = useDispatch();
    const favoriteItems = useSelector((state) => state.favorites.items);
    
    const testProduct = {
        id: 'test-product-1',
        name: 'Test Product',
        title: 'Test Product',
        price: 29.99,
        images: ['https://via.placeholder.com/150'],
        inStock: true,
        category: 'test'
    };

    const handleAddToFavorites = () => {
        dispatch(addToFavorites(testProduct));
    };

    const handleRemoveFromFavorites = () => {
        dispatch(removeFromFavorites(testProduct.id));
    };

    const content = {
        color: "white",
        height: "fit-content",
        fontColor: "black",
        productDescription: true
    };

    return (
        <>
            <Navbar content={content} isDarkNav={false} />
            <Box p="xl" style={{ textAlign: 'center', minHeight: '70vh' }}>
                <Title order={2} mb="lg">Redux State Test</Title>
                
                <Box mb="xl">
                    <Text size="lg" mb="md">
                        Favorite Items Count: {favoriteItems.length}
                    </Text>
                    
                    {favoriteItems.length > 0 && (
                        <Box mb="md">
                            <Text size="md" fw={500}>Favorite Items:</Text>
                            {favoriteItems.map(item => (
                                <Text key={item.id}>{item.name} (ID: {item.id})</Text>
                            ))}
                        </Box>
                    )}
                </Box>
                
                <Flex direction="column" align="center" gap="md">
                    <Button onClick={handleAddToFavorites} color="green" size="lg">
                        Add Test Product to Favorites
                    </Button>
                    
                    <Button onClick={handleRemoveFromFavorites} color="red" size="lg">
                        Remove Test Product from Favorites
                    </Button>
                </Flex>
            </Box>
            <Features />
            <Footer />
        </>
    );
};

export default ReduxTestPage;