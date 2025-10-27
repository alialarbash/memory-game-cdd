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
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingVertical: 20,
    paddingHorizontal: 25,
    borderBottomWidth: 0,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    backdropFilter: "blur(20px)",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
    backgroundColor: "rgba(0, 0, 0, 0.02)",
    borderRadius: 20,
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
    paddingVertical: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "600",
    marginBottom: 6,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  statValue: {
    fontSize: 20,
    color: "#1f2937",
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  restartButton: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 20,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.2)",
    shadowColor: "#ef4444",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  restartButtonText: {
    color: "#ef4444",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

export default GameHeader;
