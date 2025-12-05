# Chess Engine Frontend

A complete, production-ready React chess application with a modular component architecture designed for seamless integration with backend chess engines. Built with modern web technologies and following clean design principles inspired by Lichess and Chess.com.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Component Architecture](#component-architecture)
- [Game Logic](#game-logic)
- [Theming System](#theming-system)
- [API Integration](#api-integration)
- [Installation & Setup](#installation--setup)
- [Usage Guide](#usage-guide)
- [Future Enhancements](#future-enhancements)

## Overview

This is a fully functional chess frontend application built with React, TypeScript, and Tailwind CSS. The application provides a complete chess-playing experience with piece movement validation, capture animations, pawn promotion, player toss mechanics, and a comprehensive theming system. The architecture is designed to be modular and export-friendly, making it easy to integrate Figma designs directly into the codebase.

The application follows modern React patterns with TypeScript for type safety, Motion (Framer Motion) for smooth animations, and shadcn/ui components for a polished UI experience.

## Features

### Core Gameplay Features

- **Complete Chess Piece Movement**: All six chess pieces (King, Queen, Rook, Bishop, Knight, Pawn) with proper movement rules
- **Move Validation**: Visual indicators for valid moves when a piece is selected
- **Piece Capture**: Smooth animations when pieces are captured
- **Pawn Promotion**: Modal dialog for selecting promotion piece when pawns reach the opposite end
- **Player Toss**: Coin toss mechanism to determine which player goes first (white/black)
- **Turn Management**: Clear indication of whose turn it is
- **Move History**: Comprehensive move log with algebraic notation and piece icons

### Visual Features

- **Multiple Color Themes**: 6 pre-configured chess board themes (Classic, Ocean, Forest, Purple, Sunset, Monochrome)
- **Custom Theme Creator**: Build your own color scheme with real-time preview
- **Smooth Animations**: Motion-based animations for pieces, captures, and UI interactions
- **Responsive Design**: Adapts to different screen sizes
- **Visual Feedback**: Selected squares, valid move indicators, hover states
- **Coordinate Labels**: File labels (a-h) and rank labels (1-8) for easy square identification

### UI Components

- **Interactive Chess Board**: 8x8 grid with alternating colored squares
- **Player Panels**: Display player information and captured pieces
- **Move Log Panel**: Scrollable, full-height panel showing all moves with latest at top
- **Game Controls**: Reset game, undo moves, settings
- **Theme Configuration Panel**: Visual theme selector and customizer
- **Modal Dialogs**: For toss selection and pawn promotion

## Technology Stack

### Core Technologies

- **React 18+**: Modern React with hooks and functional components
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS v4.0**: Utility-first CSS framework for styling
- **Motion (Framer Motion)**: Animation library for smooth, physics-based animations

### UI Libraries

- **shadcn/ui**: High-quality, accessible React components
  - Dialog/Modal components
  - Card components
  - Button components
  - Select components
  - Scroll Area components
  - Label components
- **Lucide React**: Icon library for UI elements

### Build Tools

- **Vite**: Fast build tool and development server
- **ESM**: ES Module imports for modern JavaScript

## Project Structure

```
/
├── App.tsx                          # Main application component
├── styles/
│   └── globals.css                  # Global styles and Tailwind configuration
├── components/
│   ├── ChessBoard.tsx              # Main chess board container
│   ├── Square.tsx                   # Individual board square
│   ├── Piece.tsx                    # Chess piece rendering
│   ├── ValidMoveIndicator.tsx      # Visual indicator for valid moves
│   ├── MoveLog.tsx                  # Move history panel
│   ├── PlayerPanel.tsx              # Player information display
│   ├── GameControls.tsx             # Game action buttons
│   ├── ThemeConfigPanel.tsx         # Theme selector and customizer
│   ├── TossModal.tsx                # Coin toss selection dialog
│   ├── PromotionModal.tsx           # Pawn promotion dialog
│   ├── KillAnimation.tsx            # Piece capture animation
│   └── ui/                          # shadcn/ui components
│       ├── dialog.tsx
│       ├── card.tsx
│       ├── button.tsx
│       ├── select.tsx
│       ├── scroll-area.tsx
│       └── label.tsx
└── README.md                        # This file
```

## Component Architecture

### App.tsx (Main Component)

The root component that orchestrates the entire chess game. It manages:

- **Game State**: Board position, current turn, selected square, valid moves
- **Move History**: Array of moves with timestamps and notation
- **Captured Pieces**: Tracking pieces captured by each player
- **Game Phase**: Toss phase, gameplay phase, game over
- **Theme Management**: Current theme and custom theme settings

**Key State Variables:**
- `board`: 8x8 array of chess pieces (with color prefix: 'w' or 'b' + piece symbol)
- `currentTurn`: 'white' | 'black'
- `selectedSquare`: Currently selected square position
- `validMoves`: Array of valid move positions for selected piece
- `moves`: Array of all moves made in the game
- `showTossModal`: Boolean for toss modal visibility
- `showPromotionModal`: Boolean for promotion modal visibility
- `currentTheme`: Active chess board theme

### ChessBoard.tsx

The main chess board rendering component that displays the 8x8 grid.

**Features:**
- Renders 64 squares in an 8x8 grid
- Displays rank labels (1-8) on the left side
- Displays file labels (a-h) on the bottom
- Applies theme colors to squares
- Handles square click events
- Highlights selected squares and valid moves

**Props:**
- `board`: Current board state
- `theme`: Color theme for squares
- `selectedSquare`: Currently selected position
- `validMoves`: Array of valid move positions
- `onSquareClick`: Click handler for square interaction

### Square.tsx

Individual chess board square component.

**Features:**
- Renders a single square with appropriate color
- Displays chess piece if present
- Shows selection highlight
- Displays valid move indicator
- Hover effects and cursor changes
- Smooth color transitions

**Props:**
- `piece`: Chess piece on this square (or null)
- `isLight`: Boolean indicating square color pattern
- `isSelected`: Whether this square is currently selected
- `isValidMove`: Whether this square is a valid move destination
- `lightColor`: Hex color for light squares
- `darkColor`: Hex color for dark squares
- `onClick`: Click handler

### Piece.tsx

Chess piece rendering component using Unicode chess symbols.

**Features:**
- Renders chess pieces as Unicode symbols (♔♕♖♗♘♙)
- Color differentiation: white pieces (white color) vs black pieces (black color)
- Text shadows and strokes for visibility on both square colors
- Scale animation on piece creation
- Pointer events disabled (parent square handles clicks)

**Piece Format:**
- Pieces are stored with color prefix: 'w♔' for white king, 'b♙' for black pawn
- The component extracts color from prefix and renders appropriate styling

### ValidMoveIndicator.tsx

Visual indicator for valid move destinations.

**Features:**
- Circle or ring indicator on valid move squares
- Different styles for empty squares vs. capture moves
- Fade-in animation when displayed
- Semi-transparent to show underlying square

### MoveLog.tsx

Comprehensive move history panel.

**Features:**
- **Full Height**: Occupies entire vertical space (calc(100vh - 8rem))
- **Scrollable**: Uses ScrollArea component for long game history
- **Latest First**: Moves are displayed in reverse order (newest at top)
- **Algebraic Notation**: Shows standard chess notation (e.g., "e2-e4")
- **Piece Icons**: Displays actual chess piece symbols for both moving and captured pieces
- **Visual Differentiation**: White moves have light backgrounds, black moves have dark
- **Capture Indication**: Shows "×" symbol and captured piece icon
- **Move Numbers**: Sequential numbering for each move
- **Timestamps**: Time when each move was made
- **Current Turn Indicator**: Footer showing whose turn it is

**Move Data Structure:**
```typescript
interface Move {
  piece: string;              // Piece that moved (e.g., 'w♔')
  from: string;               // Starting position (e.g., 'e2')
  to: string;                 // Ending position (e.g., 'e4')
  captured: string | null;    // Captured piece if any
  notation: string;           // Simple notation
  algebraicNotation: string;  // Standard chess notation
  pieceIcon: string;          // Piece symbol without color prefix
  capturedIcon?: string;      // Captured piece symbol
  timestamp: Date;            // When move was made
}
```

### PlayerPanel.tsx

Player information and status display.

**Features:**
- Player name/color display
- Active turn indicator
- Captured pieces display
- Material advantage calculation
- Smooth animations for captures

**Props:**
- `player`: 'white' | 'black'
- `isActive`: Whether it's this player's turn
- `capturedPieces`: Array of pieces captured by opponent

### GameControls.tsx

Game action buttons and controls.

**Features:**
- New Game button (resets board and game state)
- Undo Move button (reverts last move)
- Settings button (future: game settings)
- Disabled states when actions aren't available
- Icon-based buttons with tooltips

### ThemeConfigPanel.tsx

Chess board theme selector and customizer.

**Features:**
- **Preset Themes**: 6 pre-configured color schemes
  - Classic: #F0D9B5 / #B58863
  - Ocean: #A8DADC / #457B9D
  - Forest: #C7DCA7 / #6B8E23
  - Purple: #E0BBE4 / #957DAD
  - Sunset: #FFD6A5 / #FF6F61
  - Monochrome: #E0E0E0 / #757575
- **Custom Theme Builder**: Color pickers for creating custom themes
- **Live Preview**: Real-time board preview when selecting colors
- **Theme Persistence**: Selected theme persists during gameplay
- **Visual Theme Cards**: Preview swatches for each preset theme

### TossModal.tsx

Coin toss selection dialog for game start.

**Features:**
- Modal dialog overlay
- Selection buttons for White or Black
- Animated transitions
- Determines which player starts the game
- Can be dismissed (defaults to white starting)

### PromotionModal.tsx

Pawn promotion piece selection dialog.

**Features:**
- Appears when pawn reaches opposite end (rank 1 or rank 8)
- Shows 4 promotion options: Queen, Rook, Bishop, Knight
- Visual piece preview for each option
- Color-appropriate pieces (white/black)
- Cannot be dismissed (must select a piece)

### KillAnimation.tsx

Animated overlay for piece captures.

**Features:**
- Explosion/fade effect when piece is captured
- Displays captured piece briefly
- Scales and fades out animation
- Positioned over the square where capture occurred
- Non-blocking (doesn't interrupt gameplay)

## Game Logic

### Board Representation

The chess board is represented as an 8×8 two-dimensional array:

```typescript
type BoardState = (string | null)[][];
```

- **Rows**: Index 0-7 representing ranks 8-1
- **Columns**: Index 0-7 representing files a-h
- **Pieces**: Stored as strings with color prefix + Unicode symbol
  - Examples: 'w♔' (white king), 'b♟' (black pawn)
- **Empty Squares**: Represented by `null`

### Initial Board Setup

```
Row 0: b♖ b♘ b♗ b♕ b♔ b♗ b♘ b♖  (Black back rank)
Row 1: b♙ b♙ b♙ b♙ b♙ b♙ b♙ b♙  (Black pawns)
Row 2-5: Empty squares
Row 6: w♙ w♙ w♙ w♙ w♙ w♙ w♙ w♙  (White pawns)
Row 7: w♖ w♘ w♗ w♕ w♔ w♗ w♘ w♖  (White back rank)
```

### Move Validation

Each piece type has specific movement rules implemented in `calculateValidMoves()`:

**Pawn (♙)**
- **White Pawns**: Move up (decreasing row index)
  - One square forward if empty
  - Two squares forward from starting position (row 6) if path is clear
  - Diagonal captures (one square diagonally forward if enemy piece present)
  - Promotion when reaching row 0
- **Black Pawns**: Move down (increasing row index)
  - One square forward if empty
  - Two squares forward from starting position (row 1) if path is clear
  - Diagonal captures (one square diagonally forward if enemy piece present)
  - Promotion when reaching row 7

**Knight (♘)**
- L-shaped movement: 2 squares in one direction, 1 square perpendicular
- 8 possible moves: [-2,-1], [-2,1], [-1,-2], [-1,2], [1,-2], [1,2], [2,-1], [2,1]
- Can jump over other pieces
- Can capture enemy pieces

**Rook (♖)**
- Horizontal and vertical movement
- Any number of squares in straight lines
- Blocked by pieces (own or enemy)
- Can capture enemy pieces

**Bishop (♗)**
- Diagonal movement
- Any number of squares diagonally
- Blocked by pieces
- Can capture enemy pieces

**Queen (♕)**
- Combination of rook and bishop
- Moves any number of squares horizontally, vertically, or diagonally
- Most powerful piece

**King (♔)**
- Moves one square in any direction (8 possible moves)
- Horizontal, vertical, or diagonal
- Cannot move into check (not yet implemented)
- Castling (future enhancement)

### Move Execution

When a valid move is made:

1. **Capture Detection**: Check if destination square contains enemy piece
2. **Board Update**: Move piece from source to destination
3. **Piece Removal**: Remove captured piece from board
4. **Move Recording**: Add move to history with full details
5. **Promotion Check**: If pawn reaches end, show promotion modal
6. **Turn Switch**: Change active player
7. **Animation Trigger**: Play capture animation if applicable

### Position Notation

Squares are identified using algebraic notation:
- **Files**: a-h (columns 0-7)
- **Ranks**: 1-8 (rows 7-0, inverted)
- **Examples**: 'e4', 'a1', 'h8'

Conversion functions:
```typescript
const posToNotation = (row: number, col: number): string => {
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
  return files[col] + ranks[row];
};
```

## Theming System

### Theme Structure

```typescript
interface ChessTheme {
  name: string;
  lightSquare: string;  // Hex color
  darkSquare: string;   // Hex color
}
```

### Preset Themes

1. **Classic**: Traditional wooden chess board
   - Light: #F0D9B5 (cream)
   - Dark: #B58863 (brown)

2. **Ocean**: Blue water theme
   - Light: #A8DADC (light blue)
   - Dark: #457B9D (dark blue)

3. **Forest**: Green nature theme
   - Light: #C7DCA7 (light green)
   - Dark: #6B8E23 (olive green)

4. **Purple**: Elegant purple theme
   - Light: #E0BBE4 (lavender)
   - Dark: #957DAD (purple)

5. **Sunset**: Warm orange/coral theme
   - Light: #FFD6A5 (peach)
   - Dark: #FF6F61 (coral)

6. **Monochrome**: Grayscale minimalist
   - Light: #E0E0E0 (light gray)
   - Dark: #757575 (dark gray)

### Custom Themes

Users can create custom themes by:
1. Selecting "Custom" in the theme panel
2. Using color pickers to choose light and dark square colors
3. Preview updates in real-time
4. Theme persists until page reload

## API Integration

The application is structured to easily integrate with backend chess engines through API endpoints. Here are the recommended integration points:

### Game Initialization

```typescript
POST /api/game/new
Response: {
  gameId: string;
  initialBoard: BoardState;
  startingPlayer: 'white' | 'black';
}
```

### Toss/Player Selection

```typescript
POST /api/game/toss
Body: {
  gameId: string;
  selectedColor: 'white' | 'black';
}
Response: {
  success: boolean;
  startingPlayer: 'white' | 'black';
}
```

### Move Validation

```typescript
POST /api/game/validate-move
Body: {
  gameId: string;
  from: { row: number; col: number };
  to: { row: number; col: number };
  piece: string;
}
Response: {
  valid: boolean;
  validMoves?: Position[];
  reason?: string;
}
```

### Move Execution

```typescript
POST /api/game/move
Body: {
  gameId: string;
  from: string;  // e.g., 'e2'
  to: string;    // e.g., 'e4'
  piece: string;
  captured?: string;
}
Response: {
  success: boolean;
  newBoard: BoardState;
  moveNotation: string;
  gameStatus: 'ongoing' | 'check' | 'checkmate' | 'stalemate';
}
```

### Pawn Promotion

```typescript
POST /api/game/promote
Body: {
  gameId: string;
  position: string;
  piece: string;  // 'w♕', 'b♖', etc.
}
Response: {
  success: boolean;
  newBoard: BoardState;
}
```

### Game State

```typescript
GET /api/game/:gameId/state
Response: {
  gameId: string;
  board: BoardState;
  currentTurn: 'white' | 'black';
  moves: Move[];
  capturedPieces: {
    white: string[];
    black: string[];
  };
  gameStatus: string;
}
```

## Installation & Setup

### Prerequisites

- Node.js 16+ 
- npm or yarn package manager

### Installation Steps

1. **Clone the repository** (or copy files)
   ```bash
   git clone <repository-url>
   cd chess-engine-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

### Environment Variables

Currently, the application runs standalone without backend integration. To connect to a backend:

1. Create `.env` file
2. Add API endpoint:
   ```
   VITE_API_URL=https://your-backend-api.com
   ```

3. Update API calls in components to use the endpoint

## Usage Guide

### Starting a Game

1. **Launch Application**: Open in browser
2. **Toss Modal**: Select White or Black (or dismiss for White)
3. **Game Begins**: Board is set up in starting position

### Playing the Game

1. **Select Piece**: Click on your piece (must be your turn)
2. **View Valid Moves**: Green circles/rings show where piece can move
3. **Make Move**: Click on a valid destination square
4. **Piece Moves**: Piece animates to new position
5. **Capture**: If capturing, animation plays and piece is removed
6. **Turn Switches**: Automatically switches to opponent

### Pawn Promotion

1. **Move Pawn**: Move pawn to opposite end of board
2. **Promotion Modal**: Appears automatically
3. **Select Piece**: Choose Queen, Rook, Bishop, or Knight
4. **Pawn Transforms**: Pawn is replaced with selected piece

### Theme Customization

1. **Open Theme Panel**: Located on right side
2. **Select Preset**: Click on any preset theme card
3. **Custom Theme**: 
   - Click "Custom" option
   - Use color pickers for light/dark squares
   - Watch live preview

### Game Controls

- **New Game**: Resets board to starting position, clears move log
- **Undo Move**: Reverses last move (if available)
- **Settings**: Reserved for future features

### Move Log

- **Scroll**: Use mouse wheel or scrollbar to navigate history
- **Latest First**: Most recent moves appear at top
- **Move Details**: Each entry shows:
  - Move number
  - Piece icon
  - Algebraic notation
  - Captured piece (if applicable)
  - Timestamp

## Future Enhancements

### Gameplay Features

- [ ] **Check Detection**: Highlight king when in check
- [ ] **Checkmate Detection**: End game when checkmate occurs
- [ ] **Stalemate Detection**: Detect draw conditions
- [ ] **Castling**: Implement kingside and queenside castling
- [ ] **En Passant**: Special pawn capture rule
- [ ] **Move Timer**: Chess clock for timed games
- [ ] **Draw Offers**: Request and accept/decline draws
- [ ] **Resignation**: Allow players to resign

### AI Features

- [ ] **Computer Opponent**: Play against AI
- [ ] **Difficulty Levels**: Adjustable AI strength
- [ ] **Move Suggestions**: Hint system for beginners
- [ ] **Analysis Mode**: Post-game analysis with best moves

### UI Enhancements

- [ ] **Sound Effects**: Audio for moves, captures, check
- [ ] **Board Rotation**: Flip board for black's perspective
- [ ] **Piece Sets**: Alternative piece designs
- [ ] **Animation Speed**: Adjustable animation timing
- [ ] **Keyboard Shortcuts**: Hot keys for common actions
- [ ] **Fullscreen Mode**: Immersive gameplay
- [ ] **Dark Mode**: UI dark theme

### Social Features

- [ ] **Multiplayer**: Online play with other users
- [ ] **Game Rooms**: Create/join game lobbies
- [ ] **Chat**: In-game messaging
- [ ] **Player Profiles**: User accounts and stats
- [ ] **Leaderboards**: Rankings and ratings
- [ ] **Game History**: Save and replay past games

### Export Features

- [ ] **PGN Export**: Standard chess notation export
- [ ] **FEN String**: Board position export
- [ ] **Share Game**: Generate shareable links
- [ ] **Image Export**: Screenshot of board position
- [ ] **Print Board**: Printer-friendly output

### Technical Improvements

- [ ] **Backend Integration**: Connect to chess engine API
- [ ] **Database**: Persist games and user data
- [ ] **WebSocket**: Real-time multiplayer updates
- [ ] **PWA**: Progressive Web App capabilities
- [ ] **Mobile App**: Native mobile versions
- [ ] **Offline Mode**: Play without internet
- [ ] **Unit Tests**: Comprehensive test coverage
- [ ] **E2E Tests**: End-to-end testing with Playwright/Cypress

### Accessibility

- [ ] **Screen Reader**: ARIA labels and descriptions
- [ ] **Keyboard Navigation**: Full keyboard support
- [ ] **High Contrast**: Accessibility color themes
- [ ] **Move Announcements**: Audio move notifications
- [ ] **Reduced Motion**: Respect prefers-reduced-motion

---

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

[Add your license here]

## Credits

- **Design Inspiration**: Lichess, Chess.com
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **Chess Pieces**: Unicode Chess Symbols

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: [your-email@example.com]

---

**Built with ♟️ by [Your Name/Team]**

Last Updated: November 20, 2025
