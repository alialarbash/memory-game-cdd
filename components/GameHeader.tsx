import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

interface GameStats {
  moves: number;
  matches: number;
  timeStarted: number;
}

interface GameHeaderProps {
  gameStats: GameStats;
  onRestart: () => void;
}

const GameHeader: React.FC<GameHeaderProps> = ({ gameStats, onRestart }) => {
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(Math.round((Date.now() - gameStats.timeStarted) / 1000));
    }, 1000); // Update every second

    return () => clearInterval(timer);
  }, [gameStats.timeStarted]);

  return (
    <View style={styles.gameHeader}>
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>⏱️ Time</Text>
          <Text style={styles.statValue}>{elapsedTime}s</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>🎯 Moves</Text>
          <Text style={styles.statValue}>{gameStats.moves}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>✅ Matches</Text>
          <Text style={styles.statValue}>{gameStats.matches}/8</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.restartButton} onPress={onRestart}>
        <Text style={styles.restartButtonText}>🔄 Restart</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  gameHeader: {
    backgroundColor: "#ffffff",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statLabel: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "500",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    color: "#1e293b",
    fontWeight: "bold",
  },
  restartButton: {
    backgroundColor: "#f59e0b",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
    alignSelf: "center",
  },
  restartButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default GameHeader;
