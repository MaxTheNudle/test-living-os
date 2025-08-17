import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { ProductType } from "@/types";
import { useRouter } from "expo-router";
import { useLocalSearchParams, Stack } from "expo-router";
import axios from "axios";
import { useState } from "react";

export default function Product() {
  const selectedProduct: ProductType | null = useSelector(
    (state: RootState) => state.selectedProduct.product
  );

  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [product, setProduct] = useState<ProductType | null>(selectedProduct);
  const { id } = useLocalSearchParams();

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products/" + id
      );
      setProduct(response.data);
    } catch (error) {
      setError(true);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  if (!product || error) {
    return router.back();
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      refreshControl={
        <RefreshControl
          refreshing={loading}
          onRefresh={fetchData}
          colors={["#007AFF"]}
        />
      }
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.productImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.title}>{product.title}</Text>

        <View style={styles.priceAndRatingContainer}>
          <View style={styles.ratingBox}>
            <Text style={styles.ratingText}>{product.rating.rate} ★</Text>
            <Text style={styles.ratingCount}>
              ({product.rating.count} reviews)
            </Text>
          </View>
          <Text style={styles.priceText}>
            ${product.price.toLocaleString()}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Category ss</Text>
        <Text style={styles.categoryText}>{product.category}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.descriptionText}>{product.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#F5F5F5",
    paddingBottom: 24,
  },
  imageContainer: {
    height: 200,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    marginHorizontal: 16,
  },
  productImage: {
    width: "50%",
    height: "50%",
  },
  detailsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginHorizontal: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#333333",
    textAlign: "center",
  },
  priceAndRatingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFC107",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  ratingCount: {
    fontSize: 14,
    color: "#fff",
  },
  priceText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4CAF50",
  },
  divider: {
    height: 1,
    backgroundColor: "#F5F5F5",
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 16,
    color: "#666666",
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#666666",
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  notFoundText: {
    fontSize: 18,
    color: "#666666",
  },
});
