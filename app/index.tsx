import React from 'react';
import { ScrollView, StyleSheet, Text } from "react-native";
import Ex01 from './Ex01';
import Ex02 from './Ex02';
import Ex03 from './Ex03';
import Ex04 from './Ex04';
import Ex05 from './Ex05';
import Ex06 from './Ex06';
import Ex08 from './Ex08';

export default function Home() {
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={true}>
            <Text style={styles.title}>Bài 1</Text>
            <Ex01 />


            <Text style={styles.title}>Bài 2</Text>
            <Ex02 />

            <Text style={styles.title}>Bài 3</Text>
            <Ex03 />

            <Text style={styles.title}>Bài 4</Text>
            <Ex04 />

            <Text style={styles.title}>Bài 5</Text>
            <Ex05 />

            <Text style={styles.title}>Bài 6</Text>
            <Ex06 />

            <Text style={styles.title}>bai 7 tao 1 file globar css toan cuc</Text>

            <Text style={styles.title}>Bài 8</Text>
            <Ex08 />
        </ScrollView>

    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginVertical: 12,
    },
});
