"use client";

import React from 'react'
import { Button } from '@mantine/core'

const ButtonComponent = ({ data }) => {
    return (
        <Button w={"fit-content"} variant="filled" ff={"Plus Jakarta Sans"} color="orange" radius={"md"} size="md">{data}</Button>
    )
}

export default ButtonComponent