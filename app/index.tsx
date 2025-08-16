import { StyleSheet , FlatList  } from 'react-native';
import axios from 'axios';

import { useEffect, useState } from 'react';4

import { Text, View } from '@/components/Themed';

import ItemCard from '@/components/itemCard';
import { ItemProps } from '@/types';


export default function TabOneScreen() {
  const [data, setData] = useState<ItemProps[]>([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

   const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      setData(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError(true);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={({ item }) => <ItemCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.itemList}
        ListEmptyComponent={
          loading ? <Text>Loading...</Text> : error ? <Text>Error loading data</Text> : null
        }
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}

      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    overflowX: 'hidden', 
  },
  itemList: {
    paddingHorizontal: 16,

  }
});
