// utils/hooks/useHoverState.js
import { useState } from "react";

// Generic hover/active state handler
export const useHoverState = () => {
    const [hoverIndex, setHoverIndex] = useState(null);
    const [activeName, setActiveName] = useState(null);

    const onEnter = (index) => () => setHoverIndex(index);
    const onLeave = () => setHoverIndex(null);
    const onClick = (name) => setActiveName(name);

    return {
        hoverIndex,
        activeName,
        onEnter,
        onLeave,
        onClick,
    };
};
