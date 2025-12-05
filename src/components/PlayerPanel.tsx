import { Card } from './ui/card';
import { motion } from 'motion/react';
import { User, Circle } from 'lucide-react';

interface PlayerPanelProps {
  player: string;
  color: 'white' | 'black';
  isActive: boolean;
  capturedPieces: string[];
}

export function PlayerPanel({ player, color, isActive, capturedPieces }: PlayerPanelProps) {
  return (
    <Card className={`w-full max-w-2xl p-4 transition-all ${isActive ? 'ring-2 ring-blue-500 shadow-lg' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            color === 'white' ? 'bg-slate-100' : 'bg-slate-800'
          }`}>
            <User className={`w-5 h-5 ${color === 'white' ? 'text-slate-800' : 'text-white'}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span>{player}</span>
              {isActive && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Circle className="w-3 h-3 fill-green-500 text-green-500" />
                </motion.div>
              )}
            </div>
            <span className="text-slate-500 text-sm">{color === 'white' ? 'White' : 'Black'}</span>
          </div>
        </div>

        {/* Captured pieces */}
        <div className="flex items-center gap-1 flex-wrap max-w-xs">
          {capturedPieces.map((piece, index) => (
            <motion.span
              key={index}
              className="text-slate-400 text-sm"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              {piece}
            </motion.span>
          ))}
        </div>
      </div>
    </Card>
  );
}
