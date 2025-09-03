import { Flex } from '@mantine/core'
import React, { useState } from 'react'
import buttonStyle from "@/styles/quantityHandler.module.css"

const IncreaseDecrease = (width) => {
    const [amount, setAmount] = useState(1)
    const decre = (amount) => {
        if (amount <= 1) {
            return
        }
        setAmount((prev) => prev - 1)
    }
    const incre = () => {
        setAmount((prev) => prev + 1)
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
                padding: "5px"
            }}
        >
            <button
                className={buttonStyle.decre}
                onClick={() => decre(amount)}
            >
                -
            </button>

            <span className={buttonStyle.amount}>
                {amount}
            </span>

            <button
                className={buttonStyle.incre}
                onClick={incre}
            >
                +
            </button>
        </Flex>
    )
}

export default IncreaseDecrease