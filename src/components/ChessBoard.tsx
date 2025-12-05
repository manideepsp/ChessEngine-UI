import { ChessTheme, Position } from '../App';
import { Square } from './Square';

interface ChessBoardProps {
  board: (string | null)[][];
  theme: ChessTheme;
  selectedSquare: Position | null;
  validMoves: Position[];
  onSquareClick: (row: number, col: number) => void;
}

export function ChessBoard({ board, theme, selectedSquare, validMoves, onSquareClick }: ChessBoardProps) {
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

  return (
    <div className="inline-block shadow-2xl rounded-lg overflow-hidden">
      <div className="relative">
        {/* Rank labels (left) */}
        <div className="absolute left-2 top-0 bottom-8 flex flex-col justify-around items-center w-6 pointer-events-none z-10">
          {ranks.map((rank) => (
            <div key={rank} className="text-slate-700 select-none">
              {rank}
            </div>
          ))}
        </div>

        {/* File labels (bottom) */}
        <div className="absolute bottom-2 left-8 right-0 flex justify-around items-center h-6 pointer-events-none z-10">
          {files.map((file) => (
            <div key={file} className="text-slate-700 select-none w-20 text-center">
              {file}
            </div>
          ))}
        </div>

        {/* Board */}
        <div className="pl-8 pb-8">
          <div className="grid grid-cols-8 border-4 border-slate-800">
            {board.map((row, rowIndex) =>
              row.map((piece, colIndex) => {
                const isLight = (rowIndex + colIndex) % 2 === 0;
                const isSelected = selectedSquare?.row === rowIndex && selectedSquare?.col === colIndex;
                const isValidMove = validMoves.some(m => m.row === rowIndex && m.col === colIndex);

                return (
                  <Square
                    key={`${rowIndex}-${colIndex}`}
                    piece={piece}
                    isLight={isLight}
                    isSelected={isSelected}
                    isValidMove={isValidMove}
                    lightColor={theme.lightSquare}
                    darkColor={theme.darkSquare}
                    onClick={() => onSquareClick(rowIndex, colIndex)}
                  />
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}