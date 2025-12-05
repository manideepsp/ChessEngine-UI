import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { motion } from 'motion/react';
import { Coins } from 'lucide-react';

interface TossModalProps {
  isOpen: boolean;
  onComplete: (whitePlayer: string, blackPlayer: string) => void;
  onClose: () => void;
}

export function TossModal({ isOpen, onComplete, onClose }: TossModalProps) {
  const [playerA, setPlayerA] = useState('Player 1');
  const [playerB, setPlayerB] = useState('Player 2');
  const [tossing, setTossing] = useState(false);
  const [result, setResult] = useState<'heads' | 'tails' | null>(null);

  const handleToss = () => {
    setTossing(true);
    setResult(null);

    // Simulate coin toss animation
    setTimeout(() => {
      const outcome = Math.random() < 0.5 ? 'heads' : 'tails';
      setResult(outcome);
      setTossing(false);
    }, 1500);
  };

  const handleContinue = () => {
    if (!result) return;

    const whitePlayer = result === 'heads' ? playerA : playerB;
    const blackPlayer = result === 'heads' ? playerB : playerA;

    onComplete(whitePlayer, blackPlayer);
    
    // Reset for next time
    setTimeout(() => {
      setResult(null);
      setPlayerA('Player 1');
      setPlayerB('Player 2');
    }, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Start New Game</DialogTitle>
          <DialogDescription>
            Enter the names of the players and toss a coin to decide who plays white.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {!result && !tossing && (
            <>
              <div className="space-y-2">
                <Label htmlFor="player-a">Player A</Label>
                <Input
                  id="player-a"
                  value={playerA}
                  onChange={(e) => setPlayerA(e.target.value)}
                  placeholder="Enter name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="player-b">Player B</Label>
                <Input
                  id="player-b"
                  value={playerB}
                  onChange={(e) => setPlayerB(e.target.value)}
                  placeholder="Enter name"
                />
              </div>

              <div className="pt-4 text-center">
                <p className="text-sm text-slate-600 mb-4">
                  Toss a coin to decide who plays white
                </p>
                <Button onClick={handleToss} size="lg" className="w-full">
                  <Coins className="w-5 h-5 mr-2" />
                  Toss Coin
                </Button>
              </div>
            </>
          )}

          {tossing && (
            <div className="flex flex-col items-center justify-center py-8">
              <motion.div
                animate={{
                  rotateY: [0, 180, 360, 540, 720, 900, 1080],
                }}
                transition={{
                  duration: 1.5,
                  ease: 'easeOut',
                }}
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg flex items-center justify-center">
                  <Coins className="w-12 h-12 text-white" />
                </div>
              </motion.div>
              <p className="text-slate-600 mt-4">Tossing...</p>
            </div>
          )}

          {result && !tossing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl capitalize">{result}</span>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-slate-600 mb-2">Result:</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>White (First):</span>
                    <span>{result === 'heads' ? playerA : playerB}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Black (Second):</span>
                    <span>{result === 'heads' ? playerB : playerA}</span>
                  </div>
                </div>
              </div>

              <Button onClick={handleContinue} size="lg" className="w-full">
                Start Game
              </Button>
            </motion.div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}