import { contentData } from '@/data/contentData.js'
import { Flex, Box, Stack, Text, Title } from '@mantine/core';
import ImgModal from './ImgModal.jsx';

const Sourcing = ({ img, bg, fc, reverse, page }) => {
    const content = contentData.find((c) => c.id === page);
    if (!content) return null
    return (
        <Flex w="100%" direction={reverse ? "row-reverse" : "row"} h="110vh" bg={bg} p="5.5rem" gap="10%">
            <Box w="45%">
                <Box
                    w="100%"
                    h="100%"
                    style={{
                        backgroundImage: `url(${img})`,
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        borderRadius: "10px",
                    }}
                />
            </Box>
            <Stack w="45%">
                <Text c="red" size="0.9rem" fw="500">
                    {content.subtitle}
                </Text>
                <Title c={fc ? "white" : "black"} order={1} ff="Unbounded">
                    {content.title}
                </Title>
                <Text c="#727272ff">{content.description}</Text>
                <Stack>
                    <Title order={4} c="red" mt="xl">
                        {content.overviewTitle}
                    </Title>
                    <Flex>
                        <ImgModal images={content.imgData} />
                    </Flex>
                </Stack>
            </Stack>
        </Flex>
    );
};

export default Sourcing;
