import { Flex, Image, Text } from '@mantine/core'
import React, { useState } from 'react'
import { Modal, Button } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

const ImageDisplay = () => {
    const [opened, { open, close }] = useDisclosure(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const handelClickImage = (img) => {
        setSelectedImage(img),
            open()
    }
    const images = [
        "/Perfume2.avif",
        "/Bag3.avif",
        "/Shoes2.avif",
        "/Glass1.avif",
        "/Belt1.avif",
        "/Perfume3.avif",
        "/Bag4.avif",
        "/Shoes3.avif",

    ]
    return (
        <>
            <Flex>
                <Modal
                    opened={opened}
                    onClose={close}
                    fullScreen
                    radius={0}
                    transitionProps={{ transition: 'pop', duration: 200 }}
                >
                    <Flex align={"center"} h={"80vh"} justify={"center"} style={{
                        cursor: "zoom-out"
                    }}
                        onClick={close}
                    >
                        <Image w={"450px"} h={"450px"} src={selectedImage} />
                    </Flex>
                </Modal>
                {
                    images.map((ele, index) => (
                        <Image w={"175px"} h={"175px"} src={ele} key={index} onClick={() => handelClickImage(ele)} style={{
                            cursor: "zoom-in",
                            backgroundPosition: "center",
                            backgroundSize: "cover"
                        }} />
                    ))
                }
            </Flex>
        </>
    )
}

export default ImageDisplay