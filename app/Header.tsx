import React from "react";
import { Platform, StyleSheet, Text, View } from "react-native";

export default function Header() {
    return (
        <View style={styles.header}>
            <Text style={styles.title}>Trang chủ</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        height: 56,
        justifyContent: "center",
        paddingHorizontal: 16,
        ...Platform.select({
            ios: {
                backgroundColor: "#fff",
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: "#ccc",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 1,
            },
            android: {
                backgroundColor: "#2196F3",
                elevation: 4,
            },
        }),
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        ...Platform.select({
            ios: {
                textAlign: "center",
                color: "#000",
            },
            android: {
                textAlign: "left",
                color: "#fff",
            },
        }),
    },
});
