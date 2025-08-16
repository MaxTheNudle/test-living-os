import { ItemProps } from '@/types';
import React from 'react';
import { View, Text, Image, StyleSheet , Dimensions  } from 'react-native';

const ItemCard: React.FC<ItemProps> = ({ title, image, description }) => (
    <View style={styles.card}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
        <View style={styles.textContent}> 
        <Text style={styles.name}>{title}</Text>
        <Text style={styles.description}  numberOfLines={4} ellipsizeMode="tail">{description}</Text>
        </View>
    </View>
);

const {  width } = Dimensions.get('window');

const styles = StyleSheet.create({
    card: {
        width: width,
        height: 300,
        backgroundColor: '#fff',
        borderRadius: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        padding: 16,
        alignItems: 'center',
        justifyContent: 'flex-start',
        flexDirection: 'row',
        gap: 16,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 12,
        marginBottom: 16,
        backgroundColor: '#eee',
    },
    textContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        color: '#555',
        textIndent: '16px'
    },
});

export default ItemCard;