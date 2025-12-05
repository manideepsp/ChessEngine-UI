import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { motion } from 'motion/react';

interface PromotionModalProps {
  isOpen: boolean;
  color: 'white' | 'black';
  onSelect: (piece: string) => void;
  onClose: () => void;
}

export function PromotionModal({ isOpen, color, onSelect, onClose }: PromotionModalProps) {
  const pieces = [
    { symbol: '♕', name: 'Queen' },
    { symbol: '♖', name: 'Rook' },
    { symbol: '♗', name: 'Bishop' },
    { symbol: '♘', name: 'Knight' },
  ];

  const handleSelect = (symbol: string) => {
    // Add color prefix to the selected piece
    const coloredPiece = (color === 'white' ? 'w' : 'b') + symbol;
    onSelect(coloredPiece);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Promote Your Pawn</DialogTitle>
          <DialogDescription>Choose which piece to promote your pawn to</DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="grid grid-cols-4 gap-4">
            {pieces.map((piece, index) => (
              <motion.button
                key={piece.symbol}
                onClick={() => handleSelect(piece.symbol)}
                className="aspect-square bg-slate-100 hover:bg-slate-200 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-5xl">{piece.symbol}</span>
                <span className="text-xs text-slate-600">{piece.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}