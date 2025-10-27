# 🧠 Memory Game

A beautiful and engaging memory matching game built with React Native and Expo. Test your memory skills by matching pairs of animal emojis in this modern, component-based mobile game.

## 🎮 Features

### ✨ **Core Gameplay**

- **16 Cards**: 8 pairs of matching animal emojis
- **4x4 Grid**: Perfect layout for mobile screens
- **Card Matching**: Find matching pairs to win
- **Auto-Flip**: Non-matching cards automatically flip back
- **Smart Logic**: Prevents invalid moves and selections

### 📊 **Real-Time Statistics**

- **Live Timer**: Updates every second during gameplay
- **Move Counter**: Track your efficiency
- **Match Progress**: See your progress (X/8 matches)
- **Efficiency Rating**: Percentage of successful moves

### 🎨 **Modern UI/UX**

- **Beautiful Design**: Modern gradient backgrounds and shadows
- **Visual Feedback**: Different colors for card states
  - 🔵 Blue: Unflipped cards (showing emoji)
  - 🔴 Red: Flipped cards (hiding emoji)
  - 🟢 Green: Matched cards
- **Smooth Animations**: Card scaling and transitions
- **Responsive Layout**: Works on all screen sizes

### 🏆 **Game Completion**

- **Statistics Modal**: Detailed completion stats
- **Play Again**: Quick restart functionality
- **Main Menu**: Return to start screen
- **Achievement Tracking**: Time, moves, and efficiency

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (or physical device with Expo Go)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd memory-game-cdd
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Run on device/simulator**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

## 📱 How to Play

1. **Start the Game**: Tap "🎮 Start Game" on the welcome screen
2. **View Cards**: All cards start flipped showing their emojis
3. **Memorize**: Take a moment to remember the positions
4. **Match Pairs**: Tap cards to flip them and find matching pairs
5. **Complete**: Match all 8 pairs to win!

### 🎯 **Game Rules**

- Cards are shuffled randomly each game
- Click any card to flip it (hide the emoji)
- Find two matching cards to create a pair
- Matched pairs stay visible and turn green
- Non-matching cards flip back after 1 second
- Complete all 8 pairs to win

## 🏗️ Project Structure

```
memory-game-cdd/
├── components/
│   ├── StartScreen.tsx      # Welcome screen with title and start button
│   ├── GameHeader.tsx       # Real-time stats and restart button
│   ├── Card.tsx            # Individual card component
│   ├── GameGrid.tsx        # Grid container for all cards
│   ├── StatisticsModal.tsx # Game completion popup
│   ├── BackButton.tsx      # Reusable back button
│   └── Grid.tsx            # Legacy component (unused)
├── data/
│   └── faces.ts            # Card data with 16 emoji pairs
├── App.tsx                 # Main application component
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## 🧩 Component Architecture

### **App.tsx**

- Main application component
- State management for game logic
- Card shuffling and matching logic
- Component orchestration

### **StartScreen.tsx**

- Welcome screen with game title
- Start game button
- Beautiful gradient background

### **GameHeader.tsx**

- Real-time timer (updates every second)
- Live move counter
- Match progress display
- Restart game button

### **Card.tsx**

- Individual card component
- Handles flip states and styling
- Touch interaction
- Visual feedback for different states

### **GameGrid.tsx**

- 4x4 grid layout
- Responsive design
- Card positioning and spacing

### **StatisticsModal.tsx**

- Game completion popup
- Detailed statistics display
- Play again and main menu options
- Real-time timer in modal

### **BackButton.tsx**

- Reusable back button component
- Consistent styling
- Return to main menu functionality

## 🎨 Design System

### **Colors**

- **Primary Blue**: `#3b82f6` (unflipped cards)
- **Error Red**: `#ef4444` (flipped cards)
- **Success Green**: `#10b981` (matched cards)
- **Background**: `#f8fafc` (light gray)
- **Text Dark**: `#1e293b`
- **Text Light**: `#64748b`

### **Typography**

- **Title**: 48px, bold, white with shadow
- **Subtitle**: 20px, light weight
- **Button Text**: 16-24px, bold
- **Stats**: 14-18px, medium to bold weight

### **Spacing**

- **Card Size**: 75x75px
- **Grid Gap**: 8px
- **Container Padding**: 20px
- **Button Padding**: 15-20px

## 🔧 Technical Details

### **State Management**

- React hooks for local state
- Efficient state updates
- Proper cleanup of timers and intervals

### **Performance**

- Component-based architecture
- Optimized re-renders
- Memory leak prevention
- Efficient interval management

### **TypeScript**

- Full type safety
- Interface definitions
- Proper prop typing
- Error prevention

## 🎯 Game Statistics

The game tracks several key metrics:

- **⏱️ Time**: Total game duration in seconds
- **🎯 Moves**: Number of card selection attempts
- **✅ Matches**: Successful pair matches (out of 8)
- **🏆 Efficiency**: Percentage of successful moves

## 🚀 Future Enhancements

- [ ] Difficulty levels (6x6, 8x8 grids)
- [ ] Sound effects and haptic feedback
- [ ] High score leaderboard
- [ ] Different card themes
- [ ] Multiplayer mode
- [ ] Achievement system
- [ ] Custom card sets

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Enjoy playing the Memory Game! 🎮✨**
