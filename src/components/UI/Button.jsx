"use client";

import React from 'react'
import { Button } from '@mantine/core'

const ButtonComponent = ({ data, width, color, textColor, height, size, onClick }) => {
    return (
        <Button w={width ? "100%" : "fit-content"} h={height} c={textColor} variant="filled" ff={"Plus Jakarta Sans"} color={color ? color : "orange"} radius={"md"} size={size ? size : "md"} onClick={onClick} >{data}</Button>
    )
}

export default ButtonComponent