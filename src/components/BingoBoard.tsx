import type { BingoSquareData } from '../types';
import { BingoSquare } from './BingoSquare';

interface BingoBoardProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  onSquareClick: (squareId: number) => void;
}

export function BingoBoard({ board, winningSquareIds, onSquareClick }: BingoBoardProps) {
  return (
    <div
      className="w-full max-w-md mx-auto"
      style={{
        padding: '2px',
        background: 'linear-gradient(135deg, #2a2f3d, #1a1f2e, #2a2f3d)',
        borderRadius: '10px',
        boxShadow: '0 0 0 1px rgba(200,220,255,0.06), 0 8px 32px rgba(0,0,0,0.7)',
      }}
    >
      <div
        className="grid grid-cols-5 gap-[2px] aspect-square"
        style={{ borderRadius: '8px', overflow: 'hidden' }}
      >
        {board.map((square) => (
          <BingoSquare
            key={square.id}
            square={square}
            isWinning={winningSquareIds.has(square.id)}
            onClick={() => onSquareClick(square.id)}
          />
        ))}
      </div>
    </div>
  );
}
