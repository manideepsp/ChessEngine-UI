import { Card } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Move } from '../App';
import { motion } from 'motion/react';

interface MoveLogProps {
  moves: Move[];
  currentTurn: 'white' | 'black';
}

export function MoveLog({ moves, currentTurn }: MoveLogProps) {
  // Reverse moves to show latest at top
  const reversedMoves = [...moves].reverse();
  
  return (
    <Card className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header - Fixed */}
      <div className="p-4 border-b border-slate-200 shrink-0">
        <h2>Move Log</h2>
        <p className="text-slate-500 text-sm mt-1">
          {moves.length === 0 ? 'No moves yet' : `${moves.length} moves played`}
        </p>
      </div>

      {/* Scrollable Moves Container */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 space-y-2">
            {reversedMoves.map((move, index) => {
              const originalIndex = moves.length - 1 - index;
              const isWhiteMove = originalIndex % 2 === 0;
              
              return (
                <motion.div
                  key={originalIndex}
                  className="flex items-start gap-3 p-2 rounded hover:bg-slate-50"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    isWhiteMove ? 'bg-slate-100' : 'bg-slate-700'
                  }`}>
                    <span className={`text-sm ${isWhiteMove ? 'text-slate-600' : 'text-white'}`}>
                      {originalIndex + 1}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{move.pieceIcon}</span>
                      <span className={isWhiteMove ? 'text-slate-800' : 'text-slate-600'}>
                        {move.algebraicNotation}
                      </span>
                      {move.captured && (
                        <>
                          <span className="text-red-500">×</span>
                          <span className="text-xl">{move.capturedIcon}</span>
                        </>
                      )}
                    </div>
                    <span className="text-slate-400 text-xs">
                      {move.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Footer - Fixed */}
      <div className="p-4 border-t border-slate-200 bg-slate-50 shrink-0">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-600">Current Turn:</span>
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full ${currentTurn === 'white' ? 'bg-white border-2 border-slate-300' : 'bg-slate-800'}`} />
            <span className="capitalize">{currentTurn}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}