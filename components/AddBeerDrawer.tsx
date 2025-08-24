import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AddBeerScreen from "../screens/AddBeerScreen";

interface AddBeerDrawerProps {
  visible: boolean;
  onClose: () => void;
}

export default function AddBeerDrawer({ visible, onClose }: AddBeerDrawerProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <AddBeerScreen />
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#22394a",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 340,
  },
  closeBtn: {
    alignSelf: "center",
    marginTop: 16,
    padding: 8,
  },
  closeText: {
    color: "#14d2ebff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
