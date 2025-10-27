import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    backgroundColor: '#667eea',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  gameTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  gameSubtitle: {
    fontSize: 20,
    color: '#f0f0f0',
    textAlign: 'center',
    fontWeight: '300',
    opacity: 0.9,
  },
  startButton: {
    backgroundColor: '#4facfe',
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  startButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
});

export default StartScreen;
