import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AddBeerDrawer from "./AddBeerDrawer";

interface AddBeerTriggerProps {
  onBeerAdded?: () => void;
}

export default function AddBeerTrigger({ onBeerAdded }: AddBeerTriggerProps) {
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAddBeer = () => {
    setShowAddModal(true);
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    if (onBeerAdded) onBeerAdded();
  };

  return (
    <>
      <TouchableOpacity
        style={styles.fab}
        onPress={handleAddBeer}
        activeOpacity={0.8}
      >
        <View style={styles.fabCircle}>
          <Text style={styles.fabPlus}>+</Text>
        </View>
      </TouchableOpacity>
      <AddBeerDrawer visible={showAddModal} onClose={handleCloseModal} />
    </>
  );
}

const styles = StyleSheet.create({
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
