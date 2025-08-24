import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function BeerHeader() {
  return (
    <>
      <View style={styles.headerContainer}>
        <Image
          source={{ uri: "https://randomuser.me/api/portraits/men/32.jpg" }}
          style={styles.avatar}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>Temperature Monitor</Text>
          <Text style={styles.headerSubtitle}>
            Real-time beer container monitoring
          </Text>
        </View>
        <Ionicons
          name="notifications-outline"
          size={24}
          color="#fff"
          style={{ marginRight: 8 }}
        />
        <View style={styles.dot} />
      </View>
      <View style={styles.divider} />
    </>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#2e4a5e",
    alignSelf: "stretch",
    marginBottom: 4,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 2,
    borderColor: "#14d2ebff",
  },
  headerTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 2,
  },
  headerSubtitle: {
    color: "#b0c4d4",
    fontSize: 13,
    fontWeight: "500",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#ff3b3b",
    marginBottom: 10,
  },
});
