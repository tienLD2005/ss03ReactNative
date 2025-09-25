import { Heart, MessageCircle, Send } from 'lucide-react-native';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function PostCard() {
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Image
                    source={{ uri: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' }}
                    style={styles.avatar}
                />
                <Text style={styles.username}>thuy_anh26</Text>
            </View>

            <Image
                source={{ uri: 'https://picsum.photos/id/1018/600/400' }}
                style={styles.postImage}
            />

            <View style={styles.actionBar}>
                <Heart size={24} color="red" />
                <MessageCircle size={24} color="black" />
                <Send size={24} color="black" />
            </View>

            <Text style={styles.description}>
                <Text style={styles.username}>thuy_anh26 </Text>
                Một buổi chiều yên bình bên bờ biển. 🌊☀️
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        backgroundColor: '#fff',
        borderRadius: 10,
        margin: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 8,
    },
    username: {
        fontWeight: 'bold',
        fontSize: 14,
    },
    postImage: {
        width: '100%',
        height: 250,
        borderRadius: 8,
        marginBottom: 10,
    },
    actionBar: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        gap: 15,
        marginBottom: 10,
    },
    description: {
        fontSize: 14,
        lineHeight: 20,
    },
});
