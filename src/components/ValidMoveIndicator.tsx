import { motion } from 'motion/react';

interface ValidMoveIndicatorProps {
  hasPiece: boolean;
}

export function ValidMoveIndicator({ hasPiece }: ValidMoveIndicatorProps) {
  if (hasPiece) {
    // Show ring for capture moves
    return (
      <motion.div
        className="absolute inset-0 border-4 border-red-500/60 rounded-sm pointer-events-none"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      />
    );
  }

  // Show dot for empty square moves
  return (
    <motion.div
      className="absolute w-6 h-6 bg-slate-800/30 rounded-full pointer-events-none"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    />
  );
}
