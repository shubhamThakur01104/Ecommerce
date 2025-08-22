// utils/styleUtils.js

const baseStyle = {
    fontWeight: "600",
    transition: "all 0.3s ease-in-out",
    textDecoration: "none",
    cursor: "pointer",
};

export const commonStyle = (isHovered, isActive) => ({
    ...baseStyle,
    color: isActive || isHovered ? "white" : "grey",
});

export const navLogoStyle = (isHovered) => ({
    ...baseStyle,
    color: isHovered ? "red" : "grey",
});


export const buttonStyle = {
    backgroundColor : "orange",
    color : "white",
    size: "md",
    radius : "sm",
    variant: "filled",
}