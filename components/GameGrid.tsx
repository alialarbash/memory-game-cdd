import React from "react";
import { StyleSheet, View } from "react-native";
import Card from "./Card";

interface CardData {
  id: number;
  image: string;
}

interface GameGridProps {
  cards: CardData[];
  flippedCards: boolean[];
  matchedCards: boolean[];
  onCardPress: (index: number) => void;
}

const GameGrid: React.FC<GameGridProps> = ({
  cards,
  flippedCards,
  matchedCards,
  onCardPress,
}) => {
  return (
    <View style={styles.gameContainer}>
      <View style={styles.gridContainer}>
        {cards.map((card, index) => (
          <Card
            key={`${card.id}-${index}`}
            card={card}
            index={index}
            isFlipped={flippedCards[index]}
            isMatched={matchedCards[index]}
            onPress={onCardPress}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  gameContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    maxWidth: 360,
    gap: 8,
  },
});

export default GameGrid;
