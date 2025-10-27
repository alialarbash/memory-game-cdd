import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import cardFaces from "./data/faces";

// Import components
import StartScreen from "./components/StartScreen";
import GameHeader from "./components/GameHeader";
import GameGrid from "./components/GameGrid";
import BackButton from "./components/BackButton";
import StatisticsModal from "./components/StatisticsModal";

export default function App() {
  const [start, setStart] = useState(false);
  const [flippedCards, setFlippedCards] = useState<boolean[]>(
    new Array(16).fill(true)
  );
  const [shuffledCards, setShuffledCards] = useState(cardFaces);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<boolean[]>(
    new Array(16).fill(false)
  );
  const [gameStats, setGameStats] = useState({
    moves: 0,
    matches: 0,
    timeStarted: Date.now(),
  });
  const [showStats, setShowStats] = useState(false);

  // Function to shuffle the cards array
  const shuffleCards = () => {
    const shuffled = [...cardFaces].sort(() => Math.random() - 0.5);
    setShuffledCards(shuffled);
    setFlippedCards(new Array(16).fill(true));
    setSelectedCards([]);
    setMatchedCards(new Array(16).fill(false));
    setGameStats({
      moves: 0,
      matches: 0,
      timeStarted: Date.now(),
    });
    setShowStats(false);
  };

  // Function to handle card selection and matching
  const handleCardPress = (index: number) => {
    // Don't allow selection if card is already matched or already selected
    if (matchedCards[index] || selectedCards.includes(index)) {
      return;
    }

    // Don't allow more than 2 cards to be selected
    if (selectedCards.length >= 2) {
      return;
    }

    const newSelectedCards = [...selectedCards, index];
    setSelectedCards(newSelectedCards);

    // Flip the card
    setFlippedCards((prev) => {
      const newFlipped = [...prev];
      newFlipped[index] = false;
      return newFlipped;
    });

    // If 2 cards are selected, check for match
    if (newSelectedCards.length === 2) {
      const [firstIndex, secondIndex] = newSelectedCards;
      const firstCard = shuffledCards[firstIndex];
      const secondCard = shuffledCards[secondIndex];

      setGameStats((prev) => ({ ...prev, moves: prev.moves + 1 }));

      if (firstCard.image === secondCard.image) {
        // Match found!
        setMatchedCards((prev) => {
          const newMatched = [...prev];
          newMatched[firstIndex] = true;
          newMatched[secondIndex] = true;
          return newMatched;
        });
        setGameStats((prev) => ({ ...prev, matches: prev.matches + 1 }));
        setSelectedCards([]);

        // Check if game is complete
        setTimeout(() => {
          const newMatchedCards = [...matchedCards];
          newMatchedCards[firstIndex] = true;
          newMatchedCards[secondIndex] = true;

          const allMatched = newMatchedCards.every((matched) => matched);
          if (allMatched) {
            setShowStats(true);
          }
        }, 500);
      } else {
        // No match - flip cards back after delay
        setTimeout(() => {
          setFlippedCards((prev) => {
            const newFlipped = [...prev];
            newFlipped[firstIndex] = true;
            newFlipped[secondIndex] = true;
            return newFlipped;
          });
          setSelectedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {!start ? (
        <StartScreen
          onStartGame={() => {
            shuffleCards();
            setStart(true);
          }}
        />
      ) : (
        <>
          <GameHeader gameStats={gameStats} onRestart={shuffleCards} />

          <GameGrid
            cards={shuffledCards}
            flippedCards={flippedCards}
            matchedCards={matchedCards}
            onCardPress={handleCardPress}
          />
          <BackButton onPress={() => setStart(false)} />
        </>
      )}

      <StatisticsModal
        visible={showStats}
        gameStats={gameStats}
        onClose={() => setShowStats(false)}
        onPlayAgain={() => {
          setShowStats(false);
          shuffleCards();
        }}
        onMainMenu={() => {
          setShowStats(false);
          setStart(false);
        }}
      />

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f23",
  },
});
