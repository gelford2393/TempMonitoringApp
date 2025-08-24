import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { fetchBeerTemperature } from "../api/beerApi";
import AddBeerTrigger from "../components/AddBeerTrigger";
import BeerHeader from "../components/BeerHeader";
import BeerList from "../components/BeerList";
import { Beer } from "../types/beer";

const initialBeers: Beer[] = [
  {
    id: "1",
    name: "Pilsner",
    minTemp: 4,
    maxTemp: 6,
    image: require("../assets/images/beer1.jpg"),
  },
  {
    id: "2",
    name: "Lager",
    minTemp: 4,
    maxTemp: 7,
    image: require("../assets/images/beer2.jpg"),
  },
  {
    id: "3",
    name: "Stout",
    minTemp: 6,
    maxTemp: 8,
    image: require("../assets/images/beer3.jpg"),
  },
];

export default function AllBeersScreen() {
  const [beers, setBeers] = useState<Beer[]>(initialBeers);
  const [temps, setTemps] = useState<{ [id: string]: number }>({});
  useEffect(() => {
    beers.forEach(async (beer) => {
      try {
        const data = await fetchBeerTemperature(beer.id);
        setTemps((prev) => ({ ...prev, [beer.id]: data.temperature }));
      } catch (e) {
        setTemps((prev) => ({ ...prev, [beer.id]: NaN }));
      }
    });
  }, [beers]);

  return (
    <View style={styles.container}>
      <BeerHeader />
      <Text style={styles.sectionTitle}>Beer Containers</Text>
      <BeerList
        beers={beers}
        temps={temps}
        onDeleteBeer={(id) => setBeers(beers.filter((beer) => beer.id !== id))}
      />
      <AddBeerTrigger />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#19232b" },
  sectionTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    marginTop: 12,
    marginBottom: 12,

    letterSpacing: 0.2,
  },
  fab: {
    position: "absolute",
    right: 24,
    bottom: 36,
    zIndex: 10,
    elevation: 10,
  },
  fabCircle: {
    backgroundColor: "#59bdcaff",
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 8,
  },
  fabPlus: {
    color: "#000",
    fontSize: 24,
    marginBottom: 4,
  },
});
