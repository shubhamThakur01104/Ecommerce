import React, { useEffect, useState } from 'react'
import { useDisclosure } from '@mantine/hooks';
import { Modal, Button, Image, Flex } from '@mantine/core';

const ImgModal = ({ images }) => {
  const [opened, { open, close }] = useDisclosure(false);
  const [video, setVideo] = useState(null)


  const selectVideo = (vid) => {
    setVideo(vid)
    open()
  }

  return (
    <>
      <Flex gap={"md"}>
        {
          images.map((ele, index) => (

            <Image src={ele.pic} key={index} style={{
              cursor: "zoom-in",
              width: "165px",
              height: "165px",
              backgroundPosition: "center",
              backgroundSize: "cover",
              borderRadius: "10px"
            }}
              onClick={() => selectVideo(ele.detail)}
            >
            </Image>
          ))
        }
      </Flex>
      <Modal
        opened={opened}
        onClose={close}
        fullScreen
        radius={0}
        transitionProps={{ transition: 'pop', duration: 200 }}
        withCloseButton={false}
        styles={{
          content: {
            backgroundColor: "#00000060",
            padding: 0,
            overflow: "hidden",
          },
          body: {
            padding: 0,
            margin: 0,
          },
        }}
      >
        <Flex align={"center"} justify={"center"} h={"100vh"} w={"100%"} onClick={close} style={{
          cursor: "zoom-out"
        }}>
          <video src={video} width="900px" autoPlay muted />
        </Flex>

      </Modal>
    </>
  );
};

export default ImgModal;
