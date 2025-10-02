"use client";

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice.js';

const TestRedux = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const testAddToCart = () => {
    const testProduct = {
      id: 1,
      name: "Test Product",
      title: "Test Product Title",
      price: 29.99,
      quantity: 1,
      totalPrice: 29.99,
      images: ["https://dummyimage.com/600x400/000/fff&text=Test+Product"],
      inStock: true,
    };
    
    dispatch(addToCart(testProduct));
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px' }}>
      <h2>Redux Test Component</h2>
      <p>Cart Items Count: {cartItems.length}</p>
      <button onClick={testAddToCart}>Add Test Product to Cart</button>
      <ul>
        {cartItems.map(item => (
          <li key={item.id}>{item.name} - Quantity: {item.quantity}</li>
        ))}
      </ul>
    </div>
  );
};

export default TestRedux;