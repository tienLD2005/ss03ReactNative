import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Header from "./Header";

export default function Ex05() {
    return (
        <View style={styles.container}>
            <Header />
            <View style={styles.content}>
                <Text >
                    Nội dung của ứng dụng ở đây...
                </Text>
                <Text>
                    Header ở trên sẽ tự động thay đổi theo nền tảng.

                </Text>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
        height: 600,
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});
