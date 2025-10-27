import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

interface StartScreenProps {
  onStartGame: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStartGame }) => {
  return (
    <View style={styles.startScreen}>
      <View style={styles.titleContainer}>
        <Text style={styles.gameTitle}>🧠 Memory Game</Text>
        <Text style={styles.gameSubtitle}>
          Match the cards and test your memory!
        </Text>
      </View>
      <TouchableOpacity style={styles.startButton} onPress={onStartGame}>
        <Text style={styles.startButtonText}>🎮 Start Game</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  startScreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
    backgroundColor: "#0f0f23",
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 60,
    paddingHorizontal: 20,
  },
  gameTitle: {
    fontSize: 52,
    fontWeight: "800",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 20,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
    letterSpacing: 1,
  },
  gameSubtitle: {
    fontSize: 18,
    color: "#a0a0a0",
    textAlign: "center",
    fontWeight: "400",
    opacity: 0.9,
    lineHeight: 24,
    letterSpacing: 0.5,
  },
  startButton: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    paddingVertical: 20,
    paddingHorizontal: 50,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
  },
  startButtonText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ffffff",
    textAlign: "center",
    letterSpacing: 1,
  },
});

export default StartScreen;
