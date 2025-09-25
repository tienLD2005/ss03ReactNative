import { StyleSheet } from "react-native";

export const COLORS = {
    primary: "#007bff",
    secondary: "#6c757d",
    text: "#333333",
    background: "#EEEEEE",
    white: "#FFFFFF",
    error: "#dc3545",
    success: "#28a745",
    border: "#CCCCCC",
};

export const FONT_SIZES = {
    small: 12,
    medium: 16,
    large: 20,
    title: 24,
};

export const SPACING = {
    sm: 8,
    md: 16,
    lg: 24,
};

export const CONTAINER_STYLES = StyleSheet.create({
    default: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
        padding: SPACING.md,
    },
});
