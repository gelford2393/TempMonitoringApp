import React, { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function AddBeerScreen() {
  const [name, setName] = useState("");
  const [minTemp, setMinTemp] = useState("");
  const [maxTemp, setMaxTemp] = useState("");

  const handleAdd = () => {
    setName("");
    setMinTemp("");
    setMaxTemp("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Beer Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="e.g. IPA"
      />
      <Text style={styles.label}>Min Temp (°C)</Text>
      <TextInput
        style={styles.input}
        value={minTemp}
        onChangeText={setMinTemp}
        keyboardType="numeric"
      />
      <Text style={styles.label}>Max Temp (°C)</Text>
      <TextInput
        style={styles.input}
        value={maxTemp}
        onChangeText={setMaxTemp}
        keyboardType="numeric"
      />
      <Button
        title="Add Beer"
        onPress={handleAdd}
        disabled={!name || !minTemp || !maxTemp}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  label: { marginTop: 12, marginBottom: 4, fontWeight: "bold", color: "#fff" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    color: "#fff",
    borderRadius: 6,
    padding: 8,
    marginBottom: 8,
  },
});
