import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface CardData {
  id: number;
  image: string;
}

interface CardProps {
  card: CardData;
  index: number;
  isFlipped: boolean;
  isMatched: boolean;
  onPress: (index: number) => void;
}

const Card: React.FC<CardProps> = ({
  card,
  index,
  isFlipped,
  isMatched,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.cardContainer,
        isFlipped && !isMatched && styles.cardUnflipped,
        !isFlipped && styles.cardFlipped,
        isMatched && styles.cardMatched,
      ]}
      onPress={() => onPress(index)}
    >
      <Text style={[styles.cardImage, isFlipped && { display: "none" }]}>
        {card.image}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    height: 75,
    width: 75,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    margin: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  cardUnflipped: {
    backgroundColor: "rgba(59, 130, 246, 0.9)",
    shadowColor: "#3b82f6",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  cardFlipped: {
    backgroundColor: "rgba(239, 68, 68, 0.9)",
    shadowColor: "#ef4444",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  cardMatched: {
    backgroundColor: "rgba(16, 185, 129, 0.9)",
    transform: [{ scale: 1.08 }],
    shadowColor: "#10b981",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  cardImage: {
    fontSize: 32,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});

export default Card;
