import { useDisclosure } from '@mantine/hooks';
import { RiSearch2Line, RiHandbagLine } from "react-icons/ri";
import React from 'react'

const AddToCart = ({productDescription, isHovered, fontColor}) => {
    const [opened, { open, close }] = useDisclosure(false);
    return (
        <>
            <Modal opened={opened} onClose={close} title="Authentication">
                {/* Modal content */}
            </Modal>

            <Box
                key={index}
                style={{
                    color: content.productDescription ?
                        (isHovered ? "darkred" : content.fontColor) :
                        (isHovered ? "red" : "white"), textDecoration: "none",
                    cursor: "pointer",
                }}
                onMouseEnter={navIcons.onEnter(index)}
                onMouseLeave={navIcons.onLeave}
            >
                {item.icon}
            </Box>
        </>
    )
}

export default AddToCart