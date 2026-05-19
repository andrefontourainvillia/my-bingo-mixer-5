import type { BingoSquareData } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  return (
    <div className="flex flex-col min-h-full" style={{ background: '#0b0d11' }}>
      {/* Header */}
      <header
        className="flex items-center justify-between px-3 py-2"
        style={{
          background: 'linear-gradient(180deg, #1a1f2e 0%, #141820 100%)',
          borderBottom: '1px solid #2a2f3d',
          boxShadow: '0 1px 0 rgba(200,220,255,0.04), 0 2px 12px rgba(0,0,0,0.5)',
        }}
      >
        <button
          onClick={onReset}
          className="text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded transition-all duration-150 active:scale-[0.96]"
          style={{
            fontFamily: 'var(--font-display)',
            color: '#5a6a85',
            background: 'rgba(42,47,61,0.5)',
            border: '1px solid #2a2f3d',
          }}
        >
          ← Back
        </button>
        <h1
          className="text-sm font-black tracking-[0.25em] uppercase"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(180deg, #dde8f8 0%, #8899bb 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Bingo Mixer
        </h1>
        <div className="w-16" />
      </header>

      {/* Bingo banner */}
      {hasBingo && (
        <div
          className="text-center py-2 text-sm font-bold tracking-widest uppercase"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(90deg, #1a1400 0%, #2a1f00 50%, #1a1400 100%)',
            color: '#f5c518',
            borderBottom: '1px solid rgba(245,197,24,0.3)',
            textShadow: '0 0 12px rgba(245,197,24,0.8)',
            boxShadow: '0 2px 16px rgba(245,197,24,0.15)',
            animation: 'cyan-flicker 4s ease-in-out infinite',
          }}
        >
          ★ BINGO! You got a line! ★
        </div>
      )}

      {/* Instructions */}
      <p
        className="text-center text-xs py-2 px-4 tracking-wider"
        style={{ color: '#3a4558' }}
      >
        Tap a square when you find someone who matches it
      </p>

      {/* Board */}
      <div className="flex-1 flex items-center justify-center p-3">
        <BingoBoard
          board={board}
          winningSquareIds={winningSquareIds}
          onSquareClick={onSquareClick}
        />
      </div>
    </div>
  );
}
