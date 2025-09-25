import React from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Ex04() {
    return (
        <>
            <View style={styles.container}>
                <Image source={{ uri: 'https://rikkei.edu.vn/wp-content/uploads/2024/12/logo-rikkei2.png' }} style={styles.image} ></Image>

                <View style={styles.containerInput}>
                    <TextInput style={styles.input} placeholder='Tên đăng nhập' placeholderTextColor={"#CCCCCC"}></TextInput>
                    <TextInput style={styles.input} placeholder='Mật khẩu' placeholderTextColor={"#CCCCCC"}></TextInput>
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Đăng nhập</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#EEEEEE",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 40,
    },
    image: {
        width: 300,
        height: 110,
        resizeMode: 'contain',
        marginTop: 20
    },

    containerInput: {
        marginTop: 20,
        alignItems: "center",
    },

    input: {
        borderWidth: 1,
        borderColor: "#CCCCCC",
        borderRadius: 5,
        backgroundColor: "#FFFFFF",
        padding: 10,
        marginVertical: 8,
        width: 300,
        color: "#000000",
    },

    button: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#007bff",
        borderRadius: 5,
        paddingVertical: 12,
        width: 300,
        marginTop: 10,
    },

    buttonText: {
        color: "#ffffff",
        fontWeight: "bold",
    },

});   