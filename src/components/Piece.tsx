import { motion } from 'motion/react';

interface PieceProps {
  piece: string;
}

export function Piece({ piece }: PieceProps) {
  // Extract color from prefix (w or b)
  const isBlackPiece = piece.startsWith('b');
  const symbol = piece.slice(1); // Remove color prefix
  
  return (
    <motion.div
      className="select-none pointer-events-none"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    >
      <span 
        className="text-5xl"
        style={{
          color: isBlackPiece ? '#000000' : '#FFFFFF',
          textShadow: isBlackPiece 
            ? '0 0 2px rgba(255,255,255,0.3)' 
            : '0 0 2px rgba(0,0,0,0.8), 0 1px 3px rgba(0,0,0,0.5)',
          WebkitTextStroke: isBlackPiece ? 'none' : '1px rgba(0,0,0,0.3)',
        }}
      >
        {symbol}
      </span>
    </motion.div>
  );
}