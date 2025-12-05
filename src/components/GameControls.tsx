import { Button } from './ui/button';
import { Settings, RotateCcw, Palette, Play } from 'lucide-react';
import { GamePhase } from '../App';

interface GameControlsProps {
  onNewGame: () => void;
  onStartToss: () => void;
  onToggleTheme: () => void;
  gamePhase: GamePhase;
}

export function GameControls({ onNewGame, onStartToss, onToggleTheme, gamePhase }: GameControlsProps) {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-slate-800">Chess Engine</h1>
        </div>

        <div className="flex items-center gap-2">
          {gamePhase === 'toss' ? (
            <Button onClick={onStartToss} variant="default">
              <Play className="w-4 h-4 mr-2" />
              Start Game
            </Button>
          ) : (
            <Button onClick={onNewGame} variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              New Game
            </Button>
          )}
          
          <Button onClick={onToggleTheme} variant="outline">
            <Palette className="w-4 h-4" />
          </Button>

          <Button variant="ghost">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
