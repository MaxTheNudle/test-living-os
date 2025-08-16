import React, { useState } from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet } from 'react-native';
import axios from 'axios';
import { ItemProps } from '@/types';

const SearchBar: React.FC = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<ItemProps[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        setLoading(true);
        try {
            const response = await axios.get('https://fakestoreapi.com/products');
            const filtered = response.data.filter((item: any) =>
                item.title.toLowerCase().includes(query.toLowerCase())
            );
            setResults(filtered);
        } catch (error) {
            setResults([]);
        }
        setLoading(false);
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Search products..."
                value={query}
                onChangeText={setQuery}
            />
            <Button title="Search" onPress={handleSearch} disabled={loading} />
            <FlatList
                data={results}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Text style={styles.item}>{item.title}</Text>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { padding: 16 },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8, borderRadius: 4 },
    item: { padding: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
});

export default SearchBar;