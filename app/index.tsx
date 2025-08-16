import { StyleSheet, FlatList, TouchableOpacity, RefreshControl, ActivityIndicator } from "react-native";
import axios from "axios";

import { useEffect, useState } from "react";

import { Text, View } from "@/components/Themed";

import ItemCard from "@/components/itemCard";
import { ItemProps } from "@/types";

export default function TabOneScreen() {
  const [data, setData] = useState<ItemProps[]>([]);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products"
      );
      setData(response.data);
    } catch (error) {
      setError(true);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const errorWhenLoading = () => (
    <View style={styles.errorBox}>
      <Text style={styles.errorText}>Something went wrong</Text>
      <TouchableOpacity style={styles.retryButton} onPress={fetchData}>
        <Text style={styles.retryText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  const emptyList = () => (
    <View style={styles.emptyBox}>
      <Text>No items found</Text>
    </View>
  );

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
        style={{ width: "100%"}}
        ListEmptyComponent={
          loading ? (
            <View style={styles.emptyBox}>
            <ActivityIndicator size="large" color="#007AFF" />
            </View>
          ) : error ? (
            errorWhenLoading() 
          ) : (
            emptyList()
          )
        }
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={["#007AFF"]}
          />
        }
      />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    overflowX: "hidden",
  },
  itemList: {
    paddingHorizontal: 16,
    flexGrow: 1,
  },
  emptyBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  errorBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 16,
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    marginBottom: 12,
    color: "#464646ff",
  },
  retryButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
