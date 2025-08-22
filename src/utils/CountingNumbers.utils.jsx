import { Box } from "@mantine/core";
import React, { useState } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const CountingNumbers = ({ value, suff }) => {
    const { ref, inView } = useInView({
        triggerOnce: true, // Run only once
        threshold: 0.5,    // Trigger when 50% of the section is visible
    });

    const [start, setStart] = useState(false);

    React.useEffect(() => {
        if (inView) {
            setStart(true);
        }
    }, [inView]);

    return (
        <Box
            ref={ref}
            style={{
                display: "inline-block",
                fontSize: "3rem",
                fontWeight: "700",
            }}
        >
            {start && (
                <CountUp
                    start={0}
                    end={value}
                    duration={3}
                    suffix={suff ? suff + "+" : "+"}
                />
            )}
        </Box>
    );
};

export default CountingNumbers;
