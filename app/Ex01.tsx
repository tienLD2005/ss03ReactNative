import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function Ex01() {
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: 'https://i.pravatar.cc/150' }}
                style={styles.avatar}
            />
            <Text style={styles.name}>Lê Minh Anh</Text>
            <Text style={styles.job}>Software Engineer | Mobile Developer</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        height: 300,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 2,
        borderColor: '#007bff',
        marginBottom: 10,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    job: {
        fontSize: 14,
        fontStyle: 'italic',
        color: 'gray',
    },
});
