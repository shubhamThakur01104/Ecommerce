"use client";

import React from 'react'
import { Button } from '@mantine/core'

const ButtonComponent = ({ data, width, color, textColor }) => {
    return (
        <Button w={width ? "100%" : "fit-content"} c={textColor} variant="filled" ff={"Plus Jakarta Sans"} color={color ? color : "orange"} radius={"md"} size="md">{data}</Button>
    )
}

export default ButtonComponent