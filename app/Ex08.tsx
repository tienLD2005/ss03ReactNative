import React, { useEffect, useState } from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

export default function Ex08() {
    const [titleSize, setTitleSize] = useState(22);
    const [contentSize, setContentSize] = useState(16);

    useEffect(() => {
        const updateFontSize = () => {
            const { width } = Dimensions.get("window");
            setTitleSize(width > 400 ? 26 : 22);
            setContentSize(width > 400 ? 18 : 16);
        };

        updateFontSize();
        const subscription = Dimensions.addEventListener("change", updateFontSize);
        return () => subscription?.remove();
    }, []);

    return (
        <ScrollView style={styles.container}>
            {/* Ảnh bìa */}
            <Image
                source={{ uri: "https://picsum.photos/800/400" }}
                style={styles.banner}
            />

            {/* Tiêu đề */}
            <Text style={[styles.title, { fontSize: titleSize }]}>
                React Native: Xây dựng ứng dụng di động đa nền tảng
            </Text>

            {/* Tác giả */}
            <View style={styles.authorContainer}>
                <Image
                    source={{ uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d" }}
                    style={styles.avatar}
                />
                <View style={{ marginLeft: 10 }}>
                    <Text style={styles.authorName}>Sơn Nguyễn</Text>
                    <Text style={styles.date}>Đăng ngày: 07/09/2025</Text>
                </View>
            </View>

            {/* Nội dung */}
            <Text style={[styles.content, { fontSize: contentSize }]}>
                React Native đã cách mạng hóa lĩnh vực phát triển ứng dụng di động bằng cách
                cho phép các nhà phát triển xây dựng các ứng dụng gốc cho cả iOS và Android
                từ một cơ sở mã duy nhất. Được phát triển bởi Facebook, framework này sử dụng
                thư viện React, một trong những thư viện JavaScript phổ biến nhất để xây dựng
                giao diện người dùng. {"\n\n"}
                Ưu điểm lớn nhất của React Native là hiệu suất gần như ứng dụng gốc, đồng thời
                tiết kiệm thời gian và chi phí phát triển khi không cần viết hai codebase riêng biệt.
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    banner: {
        width: "100%",
        height: 200,
        resizeMode: "cover",
    },
    title: {
        fontWeight: "bold",
        marginHorizontal: 16,
        marginTop: 12,
        fontFamily: "Roboto-Bold",
        color: "#111",
    },
    authorContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 16,
        marginTop: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    authorName: {
        fontWeight: "600",
        fontFamily: "Roboto-Medium",
        color: "#222",
    },
    date: {
        fontSize: 12,
        color: "#666",
        fontFamily: "Roboto-Regular",
    },
    content: {
        marginHorizontal: 16,
        marginVertical: 16,
        lineHeight: 24,
        fontFamily: "Roboto-Regular",
        color: "#333",
        textAlign: "justify",
    },
});
