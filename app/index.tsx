import { Text, View } from "@/components/Themed";
import { AppDispatch } from "@/store";
import { setSelectedProduct } from "@/store/selectedProductSlice";
import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useDispatch } from "react-redux";

import ItemCard from "@/components/itemCard";
import { ProductType } from "@/types";

export default function TabOneScreen() {
  const [data, setData] = useState<ProductType[]>([]);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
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

  const handleSelectItem = (item: ProductType) => {
    dispatch(setSelectedProduct(item));
    router.push({
      pathname: "/product/[id]",
      params: { id: String(item.id) },
    });
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <ItemCard {...item} callback={handleSelectItem} />
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.itemList}
        style={{ width: "100%" }}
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
