import { ItemProps } from "@/types";
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

const ItemCard: React.FC<ItemProps> = ({ title, image, description }) => (
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => console.log(`Pressed ${title}`)}
  >
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      <View style={styles.textContent}>
        <Text style={styles.name} numberOfLines={3} ellipsizeMode="tail">{title}</Text>
        <Text style={styles.description} numberOfLines={4} ellipsizeMode="tail">
          {description}
        </Text>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    width: "100%",
    height: 200,
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    padding: 16,
    alignItems: "center",
    justifyContent: "flex-start",
    flexDirection: "row",
    gap: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  image: {
    width: "30%",
    aspectRatio: 1,
    maxWidth: 100,
    borderRadius: 12,
    backgroundColor: "#eee",
  },
  textContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    color: "#555",
    textIndent: "16px",
  },
});

export default ItemCard;
