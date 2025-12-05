import { Piece } from './Piece';
import { ValidMoveIndicator } from './ValidMoveIndicator';
import { motion } from 'motion/react';

interface SquareProps {
  piece: string | null;
  isLight: boolean;
  isSelected: boolean;
  isValidMove: boolean;
  lightColor: string;
  darkColor: string;
  onClick: () => void;
}

export function Square({
  piece,
  isLight,
  isSelected,
  isValidMove,
  lightColor,
  darkColor,
  onClick,
}: SquareProps) {
  return (
    <motion.div
      className="relative w-20 h-20 flex items-center justify-center cursor-pointer transition-all"
      style={{ backgroundColor: isLight ? lightColor : darkColor }}
      onClick={onClick}
      whileHover={{ scale: 0.98 }}
      whileTap={{ scale: 0.95 }}
      animate={
        isSelected
          ? {
              boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.8) inset',
            }
          : {}
      }
    >
      {piece && <Piece piece={piece} />}
      {isValidMove && <ValidMoveIndicator hasPiece={!!piece} />}
    </motion.div>
  );
}
