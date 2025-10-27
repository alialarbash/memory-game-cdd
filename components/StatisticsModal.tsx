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
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 32,
    padding: 40,
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.4,
    shadowRadius: 32,
    elevation: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(20px)",
  },
  modalHeader: {
    alignItems: "center",
    marginBottom: 35,
  },
  modalTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: 12,
    letterSpacing: 1,
  },
  modalSubtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    fontWeight: "500",
    letterSpacing: 0.5,
  },
  statsContainer: {
    width: "100%",
    marginBottom: 35,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: "rgba(0, 0, 0, 0.03)",
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.05)",
  },
  statIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  statLabel: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "600",
    flex: 1,
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 20,
    color: "#1f2937",
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: 16,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
  },
  primaryButton: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderColor: "rgba(59, 130, 246, 0.2)",
    shadowColor: "#3b82f6",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  secondaryButton: {
    backgroundColor: "rgba(107, 114, 128, 0.1)",
    borderColor: "rgba(107, 114, 128, 0.2)",
  },
  primaryButtonText: {
    color: "#3b82f6",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  secondaryButtonText: {
    color: "#6b7280",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

export default StatisticsModal;
