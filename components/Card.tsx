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
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    margin: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  cardUnflipped: {
    backgroundColor: "#3b82f6",
  },
  cardFlipped: {
    backgroundColor: "#ef4444",
  },
  cardMatched: {
    backgroundColor: "#10b981",
    transform: [{ scale: 1.05 }],
  },
  cardImage: {
    fontSize: 36,
  },
});

export default Card;
