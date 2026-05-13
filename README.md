# 🐍 Snake and Ladder Game

A classic board game implementation with both CLI and Web versions.

## Features

✨ **Game Features:**
- 100-square board
- 7 snakes and 8 ladders
- 2-4 player support
- Dice rolling (1-6)
- Real-time position tracking
- Interactive gameplay

## Versions

### 1. **CLI Version** (Python)
Perfect for terminal-based gaming

**Requirements:**
- Python 3.6+

**Run:**
```bash
python snake_ladder_cli.py
```

### 2. **Web Version** (HTML/CSS/JavaScript)
Play in your browser with beautiful UI

**How to use:**
1. Open `index.html` in a web browser
2. Enter player names
3. Click "Roll Dice" to play

## How to Play

1. **Setup**: Enter 2-4 player names
2. **Gameplay**: Players take turns rolling a dice
3. **Movement**: Move forward by the dice value
4. **Snakes**: Land on a snake head and slide down
5. **Ladders**: Land on a ladder bottom and climb up
6. **Win**: First player to reach position 100 wins!

## Snake & Ladder Positions

| Position | Type | Destination |
|----------|------|-------------|
| 1 | Ladder | 38 |
| 4 | Ladder | 14 |
| 9 | Ladder | 31 |
| 17 | Snake | 4 |
| 21 | Ladder | 42 |
| 28 | Ladder | 84 |
| 51 | Ladder | 67 |
| 54 | Snake | 31 |
| 62 | Snake | 18 |
| 72 | Ladder | 91 |
| 80 | Ladder | 99 |
| 87 | Snake | 24 |
| 93 | Snake | 73 |
| 95 | Snake | 75 |
| 98 | Snake | 79 |

## Project Structure

```
snake-ladder-game/
├── snake_ladder_cli.py    # Command-line version
├── index.html             # Web version - HTML
├── style.css              # Web version - Styles
├── script.js              # Web version - Logic
└── README.md              # This file
```

## License

MIT License - Feel free to use and modify!

## Author

Created with ❤️ by silentshadow858