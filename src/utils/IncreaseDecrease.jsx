"use client";

import { Flex, Loader } from '@mantine/core'
import React, { useState, useEffect } from 'react'
import buttonStyle from "@/styles/quantityHandler.module.css"

const IncreaseDecrease = ({ width, initialValue = 1, onQuantityChange, disabled }) => {
    const [amount, setAmount] = useState(initialValue);
    
    useEffect(() => {
        setAmount(initialValue);
    }, [initialValue]);
    
    const decre = (currentAmount) => {
        if (currentAmount <= 1 || disabled) {
            return
        }
        const newAmount = currentAmount - 1;
        setAmount(newAmount);
        if (onQuantityChange) {
            onQuantityChange(newAmount);
        }
    }
    
    const incre = () => {
        if (disabled) return;
        const newAmount = amount + 1;
        setAmount(newAmount);
        if (onQuantityChange) {
            onQuantityChange(newAmount);
        }
    }
    
    return (
        <Flex
            align={"center"}
            justify={"space-around"}
            direction="row"
            style={{
                width: width ? width : "30%",
                border: "1px solid darkorange",
                borderRadius: "10px",
                padding: "5px",
                position: "relative"
            }}
        >
            {disabled && (
                <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "rgba(255, 255, 255, 0.7)",
                    zIndex: 10,
                    borderRadius: "10px"
                }}>
                    <Loader size="xs" color="black" />
                </div>
            )}
            <button
                className={buttonStyle.decre}
                onClick={() => decre(amount)}
                disabled={disabled}
                style={disabled ? { opacity: 0.5, cursor: "not-allowed" } : {}}
            >
                -
            </button>

            <span className={buttonStyle.amount}>
                {amount}
            </span>

            <button
                className={buttonStyle.incre}
                onClick={incre}
                disabled={disabled}
                style={disabled ? { opacity: 0.5, cursor: "not-allowed" } : {}}
            >
                +
            </button>
        </Flex>
    )
}

export default IncreaseDecrease