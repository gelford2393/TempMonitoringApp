import React from "react";
import { FlatList, View } from "react-native";
import { Beer } from "../types/beer";
import BeerCard from "./BeerCard";

interface BeerListProps {
  beers: Beer[];
  temps: { [id: string]: number };
  onDeleteBeer: (id: string) => void;
}

export default function BeerList({ beers, temps, onDeleteBeer }: BeerListProps) {
  return (
    <FlatList
      data={beers}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <BeerCard
          key={item.id}
          beer={item}
          temperature={temps[item.id]}
          onPressDelete={() => onDeleteBeer(item.id)}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      contentContainerStyle={{ paddingBottom: 120 }}
    />
  );
}
