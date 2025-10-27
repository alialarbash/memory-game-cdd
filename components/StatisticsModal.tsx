import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Modal } from "react-native";

interface GameStats {
  moves: number;
  matches: number;
  timeStarted: number;
}

interface StatisticsModalProps {
  visible: boolean;
  gameStats: GameStats;
  onClose: () => void;
  onPlayAgain: () => void;
  onMainMenu: () => void;
}

const StatisticsModal: React.FC<StatisticsModalProps> = ({
  visible,
  gameStats,
  onClose,
  onPlayAgain,
  onMainMenu,
}) => {
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (visible) {
      const timer = setInterval(() => {
        setElapsedTime(Math.round((Date.now() - gameStats.timeStarted) / 1000));
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [visible, gameStats.timeStarted]);

  const efficiency =
    gameStats.moves > 0
      ? Math.round((gameStats.matches / gameStats.moves) * 100)
      : 0;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>🎉 Congratulations! 🎉</Text>
            <Text style={styles.modalSubtitle}>
              You completed the memory game!
            </Text>
          </View>
          <View style={styles.statsContainer}>
            <View style={styles.statRow}>
              <Text style={styles.statIcon}>⏱️</Text>
              <Text style={styles.statLabel}>Time</Text>
              <Text style={styles.statValue}>{elapsedTime}s</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statIcon}>🎯</Text>
              <Text style={styles.statLabel}>Moves</Text>
              <Text style={styles.statValue}>{gameStats.moves}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statIcon}>✅</Text>
              <Text style={styles.statLabel}>Matches</Text>
              <Text style={styles.statValue}>{gameStats.matches}/8</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statIcon}>🏆</Text>
              <Text style={styles.statLabel}>Efficiency</Text>
              <Text style={styles.statValue}>{efficiency}%</Text>
            </View>
          </View>
          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.modalButton, styles.secondaryButton]}
              onPress={onMainMenu}
            >
              <Text style={styles.secondaryButtonText}>🏠 Main Menu</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, styles.primaryButton]}
              onPress={onPlayAgain}
            >
              <Text style={styles.primaryButtonText}>🔄 Play Again</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: "#ffffff",
    borderRadius: 25,
    padding: 30,
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 15,
    },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 15,
  },
  modalHeader: {
    alignItems: "center",
    marginBottom: 30,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1e293b",
    textAlign: "center",
    marginBottom: 10,
  },
  modalSubtitle: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
  },
  statsContainer: {
    width: "100%",
    marginBottom: 30,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    marginBottom: 10,
  },
  statIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  statLabel: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "500",
    flex: 1,
  },
  statValue: {
    fontSize: 18,
    color: "#1e293b",
    fontWeight: "bold",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: 15,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 15,
    alignItems: "center",
  },
  primaryButton: {
    backgroundColor: "#3b82f6",
    shadowColor: "#3b82f6",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  secondaryButton: {
    backgroundColor: "#f3f4f6",
    borderWidth: 2,
    borderColor: "#d1d5db",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryButtonText: {
    color: "#374151",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default StatisticsModal;
