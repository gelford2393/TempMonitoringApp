import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Beer } from "../types/beer";

interface BeerCardProps {
  beer: Beer;
  temperature: number | undefined;
  onPressDelete?: () => void;
}

const getStatusIcon = (
  temperature: number | undefined,
  min: number,
  max: number
) => {
  if (typeof temperature !== "number") return { icon: "🌡️", color: "#19e28a" };
  if (temperature < min) return { icon: "🔻", color: "#e21919" };
  if (temperature > max) return { icon: "🔺", color: "#e21919" };
  return { icon: "🌡️", color: "#19e28a" };
};

const BeerCard = ({ beer, temperature, onPressDelete }: BeerCardProps) => {
  const inRange =
    typeof temperature === "number" &&
    temperature >= beer.minTemp &&
    temperature <= beer.maxTemp;
  const progress =
    typeof temperature === "number"
      ? Math.max(
          0,
          Math.min(
            1,
            (temperature - beer.minTemp) / (beer.maxTemp - beer.minTemp)
          )
        )
      : 0;
  const { icon, color: iconColor } = getStatusIcon(
    temperature,
    beer.minTemp,
    beer.maxTemp
  );

  return (
    <View style={styles.card}>
      <Image source={beer.image} style={styles.image} />
      <View style={styles.info}>
        <View style={styles.headerRow}>
          <Text style={styles.name}>{beer.name}</Text>
          {onPressDelete && (
            <TouchableOpacity onPress={onPressDelete} hitSlop={8}>
              <Ionicons name="trash-outline" size={20} color="#fff" style={styles.delete} />
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.row}>
          <Text
            style={[
              styles.label,
              { color: iconColor, fontSize: 18, marginRight: 4 },
            ]}
          >
            {icon}
          </Text>
          <Text style={styles.label}>Current</Text>
          <Text
            style={[styles.temp, { color: inRange ? "#19e28a" : "#e21919" }]}
          >
            {typeof temperature === "number"
              ? `${temperature.toFixed(1)}°C`
              : "--"}
          </Text>
        </View>
        <Text style={styles.range}>
          Range: {beer.minTemp}°C - {beer.maxTemp}°C
        </Text>
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${progress * 100}%`,
                backgroundColor: inRange ? "#19e28a" : "#e21919",
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

BeerCard.displayName = "BeerCard";

export default React.memo(BeerCard);

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#22394a",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 10,
    marginRight: 16,
    backgroundColor: "#eee",
  },
  info: { flex: 1 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { color: "#fff", fontWeight: "bold", fontSize: 16, marginBottom: 4 },
  delete: { color: "#fff", fontSize: 16, marginLeft: 8 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
    justifyContent: "space-between",
  },
  icon: { fontSize: 16, marginRight: 4 },
  label: { color: "#b0c4d4", fontSize: 14 },
  temp: { fontWeight: "bold", fontSize: 18, marginLeft: 8 },
  range: { color: "#b0c4d4", fontSize: 13, marginBottom: 6 },
  progressBarBg: {
    height: 6,
    backgroundColor: "#2e4a5e",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
});
