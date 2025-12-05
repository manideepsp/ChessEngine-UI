import { useState, useEffect } from 'react';
import { ChessBoard } from './components/ChessBoard';
import { MoveLog } from './components/MoveLog';
import { ThemeConfigPanel } from './components/ThemeConfigPanel';
import { PlayerPanel } from './components/PlayerPanel';
import { GameControls } from './components/GameControls';
import { TossModal } from './components/TossModal';
import { PromotionModal } from './components/PromotionModal';
import { KillAnimation } from './components/KillAnimation';

export interface ChessTheme {
  lightSquare: string;
  darkSquare: string;
  pieceSet: string;
}

export interface Move {
  piece: string;
  from: string;
  to: string;
  captured: string | null;
  notation: string;
  algebraicNotation: string;
  pieceIcon: string;
  capturedIcon?: string;
  timestamp: Date;
}

export interface Position {
  row: number;
  col: number;
}

export interface CaptureAnimation {
  position: Position;
  piece: string;
}

export type GamePhase = 'toss' | 'playing' | 'ended';

export default function App() {
  const [gamePhase, setGamePhase] = useState<GamePhase>('toss');
  const [theme, setTheme] = useState<ChessTheme>({
    lightSquare: '#EEEED2',
    darkSquare: '#769656',
    pieceSet: 'classic',
  });
  const [moves, setMoves] = useState<Move[]>([]);
  const [whitePlayer, setWhitePlayer] = useState<string>('');
  const [blackPlayer, setBlackPlayer] = useState<string>('');
  const [currentTurn, setCurrentTurn] = useState<'white' | 'black'>('white');
  const [showTossModal, setShowTossModal] = useState(false);
  const [showPromotionModal, setShowPromotionModal] = useState(false);
  const [promotionSquare, setPromotionSquare] = useState<Position | null>(null);
  const [captureAnimation, setCaptureAnimation] = useState<CaptureAnimation | null>(null);
  const [selectedSquare, setSelectedSquare] = useState<Position | null>(null);
  const [validMoves, setValidMoves] = useState<Position[]>([]);
  const [showThemePanel, setShowThemePanel] = useState(false);

  // Initialize board with starting position
  const [board, setBoard] = useState<(string | null)[][]>(getInitialBoard());

  function getInitialBoard() {
    return [
      ['b♖', 'b♘', 'b♗', 'b♕', 'b♔', 'b♗', 'b♘', 'b♖'],
      ['b♙', 'b♙', 'b♙', 'b♙', 'b♙', 'b♙', 'b♙', 'b♙'],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      ['w♙', 'w♙', 'w♙', 'w♙', 'w♙', 'w♙', 'w♙', 'w♙'],
      ['w♖', 'w♘', 'w♗', 'w♕', 'w♔', 'w♗', 'w♘', 'w♖'],
    ];
  }

  const handleStartGame = () => {
    setShowTossModal(true);
  };

  const handleTossComplete = (white: string, black: string) => {
    setWhitePlayer(white);
    setBlackPlayer(black);
    setGamePhase('playing');
    setShowTossModal(false);
  };

  const handleNewGame = () => {
    setBoard(getInitialBoard());
    setMoves([]);
    setCurrentTurn('white');
    setSelectedSquare(null);
    setValidMoves([]);
    setGamePhase('toss');
    setShowTossModal(true);
  };

  const handleSquareClick = (row: number, col: number) => {
    if (gamePhase !== 'playing') return;

    const piece = board[row][col];
    
    // If clicking on a valid move
    if (selectedSquare && validMoves.some(m => m.row === row && m.col === col)) {
      makeMove(selectedSquare, { row, col });
      return;
    }

    // If clicking on own piece
    if (piece) {
      const isWhitePiece = piece.startsWith('w');
      const isBlackPiece = piece.startsWith('b');
      
      if ((currentTurn === 'white' && isWhitePiece) || (currentTurn === 'black' && isBlackPiece)) {
        setSelectedSquare({ row, col });
        setValidMoves(calculateValidMoves(row, col, piece));
      }
    } else {
      setSelectedSquare(null);
      setValidMoves([]);
    }
  };

  const calculateValidMoves = (row: number, col: number, piece: string): Position[] => {
    // Simplified move calculation for demo purposes
    const moves: Position[] = [];
    const isWhitePiece = piece.startsWith('w');
    const pieceType = piece.slice(1); // Remove color prefix
    
    // Pawn moves
    if (pieceType === '♙') {
      if (isWhitePiece) {
        // White pawn moves up (decreasing row)
        if (row > 0 && !board[row - 1][col]) moves.push({ row: row - 1, col });
        if (row === 6 && !board[row - 2][col] && !board[row - 1][col]) moves.push({ row: row - 2, col });
        // Captures
        if (row > 0 && col > 0 && board[row - 1][col - 1]?.startsWith('b')) {
          moves.push({ row: row - 1, col: col - 1 });
        }
        if (row > 0 && col < 7 && board[row - 1][col + 1]?.startsWith('b')) {
          moves.push({ row: row - 1, col: col + 1 });
        }
      } else {
        // Black pawn moves down (increasing row)
        if (row < 7 && !board[row + 1][col]) moves.push({ row: row + 1, col });
        if (row === 1 && !board[row + 2][col] && !board[row + 1][col]) moves.push({ row: row + 2, col });
        // Captures
        if (row < 7 && col > 0 && board[row + 1][col - 1]?.startsWith('w')) {
          moves.push({ row: row + 1, col: col - 1 });
        }
        if (row < 7 && col < 7 && board[row + 1][col + 1]?.startsWith('w')) {
          moves.push({ row: row + 1, col: col + 1 });
        }
      }
    }
    
    // Knight moves
    if (pieceType === '♘') {
      const knightMoves = [
        [-2, -1], [-2, 1], [-1, -2], [-1, 2],
        [1, -2], [1, 2], [2, -1], [2, 1]
      ];
      knightMoves.forEach(([dr, dc]) => {
        const newRow = row + dr;
        const newCol = col + dc;
        if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
          const target = board[newRow][newCol];
          if (!target || target.startsWith(isWhitePiece ? 'b' : 'w')) {
            moves.push({ row: newRow, col: newCol });
          }
        }
      });
    }

    // Rook moves (horizontal and vertical)
    if (pieceType === '♖') {
      const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];
      directions.forEach(([dr, dc]) => {
        for (let i = 1; i < 8; i++) {
          const newRow = row + dr * i;
          const newCol = col + dc * i;
          if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;
          const target = board[newRow][newCol];
          if (!target) {
            moves.push({ row: newRow, col: newCol });
          } else {
            if (target.startsWith(isWhitePiece ? 'b' : 'w')) {
              moves.push({ row: newRow, col: newCol });
            }
            break;
          }
        }
      });
    }

    // Bishop moves (diagonals)
    if (pieceType === '♗') {
      const directions = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
      directions.forEach(([dr, dc]) => {
        for (let i = 1; i < 8; i++) {
          const newRow = row + dr * i;
          const newCol = col + dc * i;
          if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;
          const target = board[newRow][newCol];
          if (!target) {
            moves.push({ row: newRow, col: newCol });
          } else {
            if (target.startsWith(isWhitePiece ? 'b' : 'w')) {
              moves.push({ row: newRow, col: newCol });
            }
            break;
          }
        }
      });
    }

    // Queen moves (combination of rook and bishop)
    if (pieceType === '♕') {
      const directions = [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];
      directions.forEach(([dr, dc]) => {
        for (let i = 1; i < 8; i++) {
          const newRow = row + dr * i;
          const newCol = col + dc * i;
          if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;
          const target = board[newRow][newCol];
          if (!target) {
            moves.push({ row: newRow, col: newCol });
          } else {
            if (target.startsWith(isWhitePiece ? 'b' : 'w')) {
              moves.push({ row: newRow, col: newCol });
            }
            break;
          }
        }
      });
    }

    // King moves
    if (pieceType === '♔') {
      const kingMoves = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1], [0, 1],
        [1, -1], [1, 0], [1, 1]
      ];
      kingMoves.forEach(([dr, dc]) => {
        const newRow = row + dr;
        const newCol = col + dc;
        if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
          const target = board[newRow][newCol];
          if (!target || target.startsWith(isWhitePiece ? 'b' : 'w')) {
            moves.push({ row: newRow, col: newCol });
          }
        }
      });
    }

    return moves;
  };

  const makeMove = (from: Position, to: Position) => {
    const newBoard = board.map(row => [...row]);
    const piece = newBoard[from.row][from.col];
    const capturedPiece = newBoard[to.row][to.col];
    
    if (!piece) return;

    // Check for pawn promotion
    if ((piece === 'w♙' && to.row === 0) || (piece === 'b♟' && to.row === 7)) {
      setPromotionSquare(to);
      setShowPromotionModal(true);
      // Store the pending move
      (window as any).pendingPromotion = { from, to, piece, capturedPiece };
      return;
    }

    // Animate capture
    if (capturedPiece) {
      setCaptureAnimation({ position: to, piece: capturedPiece });
      setTimeout(() => setCaptureAnimation(null), 500);
    }

    // Make the move
    newBoard[to.row][to.col] = piece;
    newBoard[from.row][from.col] = null;
    setBoard(newBoard);

    // Add to move log
    const fromNotation = `${String.fromCharCode(97 + from.col)}${8 - from.row}`;
    const toNotation = `${String.fromCharCode(97 + to.col)}${8 - to.row}`;
    const pieceName = getPieceName(piece);
    
    const newMove: Move = {
      piece: pieceName,
      from: fromNotation,
      to: toNotation,
      captured: capturedPiece ? getPieceName(capturedPiece) : null,
      notation: `${pieceName} ${fromNotation} → ${toNotation}${capturedPiece ? ' ×' : ''}`,
      algebraicNotation: `${fromNotation}${toNotation}${capturedPiece ? ' ×' : ''}`,
      pieceIcon: piece,
      capturedIcon: capturedPiece,
      timestamp: new Date(),
    };
    setMoves([...moves, newMove]);

    // Clear selection and toggle turn
    setSelectedSquare(null);
    setValidMoves([]);
    setCurrentTurn(currentTurn === 'white' ? 'black' : 'white');
  };

  const handlePromotion = (promotedPiece: string) => {
    const pending = (window as any).pendingPromotion;
    if (!pending) return;

    const { from, to, capturedPiece } = pending;
    const newBoard = board.map(row => [...row]);

    // Animate capture if any
    if (capturedPiece) {
      setCaptureAnimation({ position: to, piece: capturedPiece });
      setTimeout(() => setCaptureAnimation(null), 500);
    }

    // Make the move with promoted piece
    newBoard[to.row][to.col] = promotedPiece;
    newBoard[from.row][from.col] = null;
    setBoard(newBoard);

    // Add to move log
    const fromNotation = `${String.fromCharCode(97 + from.col)}${8 - from.row}`;
    const toNotation = `${String.fromCharCode(97 + to.col)}${8 - to.row}`;
    const pieceName = getPieceName(promotedPiece);
    
    const newMove: Move = {
      piece: pieceName,
      from: fromNotation,
      to: toNotation,
      captured: capturedPiece ? getPieceName(capturedPiece) : null,
      notation: `Pawn → ${pieceName} ${toNotation}${capturedPiece ? ' ×' : ''}`,
      algebraicNotation: `${fromNotation}${toNotation}${capturedPiece ? ' ×' : ''}`,
      pieceIcon: promotedPiece,
      capturedIcon: capturedPiece,
      timestamp: new Date(),
    };
    setMoves([...moves, newMove]);

    // Clear and toggle turn
    setSelectedSquare(null);
    setValidMoves([]);
    setCurrentTurn(currentTurn === 'white' ? 'black' : 'white');
    setShowPromotionModal(false);
    setPromotionSquare(null);
    delete (window as any).pendingPromotion;
  };

  const getPieceName = (piece: string): string => {
    const pieceType = piece.slice(1); // Remove color prefix
    const pieceMap: { [key: string]: string } = {
      '♔': 'King',
      '♕': 'Queen',
      '♖': 'Rook',
      '♗': 'Bishop',
      '♘': 'Knight',
      '♙': 'Pawn',
    };
    return pieceMap[pieceType] || 'Unknown';
  };

  const getCapturedPieces = (color: 'white' | 'black') => {
    return moves
      .filter(m => m.captured)
      .filter(m => {
        const capturer = m.piece;
        // If white captured, the captured piece is black
        return color === 'black' ? 
          moves.indexOf(m) % 2 === 0 : // white's turn = even index
          moves.indexOf(m) % 2 === 1;  // black's turn = odd index
      })
      .map(m => m.captured!);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <GameControls
        onNewGame={handleNewGame}
        onStartToss={handleStartGame}
        onToggleTheme={() => setShowThemePanel(!showThemePanel)}
        gamePhase={gamePhase}
      />

      <div className="flex gap-6 p-6 max-w-[1600px] mx-auto">
        {/* Main Game Area */}
        <div className="flex-1 flex flex-col items-center gap-6">
          <PlayerPanel
            player={blackPlayer || 'Black Player'}
            color="black"
            isActive={currentTurn === 'black' && gamePhase === 'playing'}
            capturedPieces={getCapturedPieces('white')}
          />

          <ChessBoard
            board={board}
            theme={theme}
            selectedSquare={selectedSquare}
            validMoves={validMoves}
            onSquareClick={handleSquareClick}
          />

          <PlayerPanel
            player={whitePlayer || 'White Player'}
            color="white"
            isActive={currentTurn === 'white' && gamePhase === 'playing'}
            capturedPieces={getCapturedPieces('black')}
          />
        </div>

        {/* Right Sidebar */}
        <div className="w-80 flex flex-col gap-4">
          <MoveLog moves={moves} currentTurn={currentTurn} />
          {showThemePanel && (
            <ThemeConfigPanel theme={theme} onThemeChange={setTheme} />
          )}
        </div>
      </div>

      {/* Modals and Overlays */}
      <TossModal
        isOpen={showTossModal}
        onComplete={handleTossComplete}
        onClose={() => setShowTossModal(false)}
      />

      <PromotionModal
        isOpen={showPromotionModal}
        color={currentTurn}
        onSelect={handlePromotion}
        onClose={() => setShowPromotionModal(false)}
      />

      <KillAnimation animation={captureAnimation} />
    </div>
  );
}