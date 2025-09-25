import React, { useEffect, useState } from "react";
import {
    Dimensions,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";

const products = [
    { id: "1", name: "Sản phẩm 1" },
    { id: "2", name: "Sản phẩm 2" },
    { id: "3", name: "Sản phẩm 3" },
    { id: "4", name: "Sản phẩm 4" },
    { id: "5", name: "Sản phẩm 5" },
    { id: "6", name: "Sản phẩm 6" },
    { id: "7", name: "Sản phẩm 7" },
    { id: "8", name: "Sản phẩm 8" },
];

export default function Ex06() {
    const [numColumns, setNumColumns] = useState(2);
    const [itemSize, setItemSize] = useState(0);

    useEffect(() => {
        const updateLayout = () => {
            const { width, height } = Dimensions.get("window");
            let columns = 2;

            if (width > height) {
                columns = 3;
            }
            if (width >= 768) {
                columns = 4;
            }

            setNumColumns(columns);
            setItemSize(width / columns - 20);
        };

        updateLayout();

        const subscription = Dimensions.addEventListener("change", updateLayout);

        return () => {
            subscription.remove();
        };
    }, []);

    const renderItem = ({ item }: { item: { id: string; name: string } }) => (
        <View style={[styles.item, { width: itemSize, height: itemSize }]}>
            <Text style={[styles.itemText, { fontSize: itemSize * 0.12 }]}>
                {item.name}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={products}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={numColumns}
                key={numColumns}
                contentContainerStyle={styles.list}
                scrollEnabled={false}
            />


        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f9f9f9",
        padding: 10,
        paddingBottom: 20,
    },
    list: {
        justifyContent: "center",
    },
    item: {
        backgroundColor: "#4f46e5",
        margin: 8,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    itemText: {
        color: "#fff",
        fontWeight: "600",
    },
});
