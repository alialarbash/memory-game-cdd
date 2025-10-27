import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface BackButtonProps {
  onPress: () => void;
}

const BackButton: React.FC<BackButtonProps> = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.backButton} onPress={onPress}>
      <Text style={styles.backButtonText}>Back</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  backButton: {
    backgroundColor: "rgba(107, 114, 128, 0.1)",
    paddingVertical: 16,
    paddingHorizontal: 35,
    borderRadius: 20,
    marginTop: 25,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "rgba(107, 114, 128, 0.2)",
    shadowColor: "#6b7280",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  backButtonText: {
    color: "#6b7280",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

export default BackButton;
