import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const baseStyle: React.CSSProperties = {
    fontFamily: 'var(--font-body)',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px',
    textAlign: 'center',
    userSelect: 'none',
    minHeight: '60px',
    width: '100%',
    height: '100%',
    fontSize: '11px',
    lineHeight: '1.3',
    fontWeight: 600,
    letterSpacing: '0.02em',
    transition: 'all 0.12s ease',
    cursor: square.isFreeSpace ? 'default' : 'pointer',
    border: 'none',
    outline: 'none',
  };

  let stateStyle: React.CSSProperties;

  if (square.isFreeSpace) {
    stateStyle = {
      background: 'linear-gradient(135deg, #00394d 0%, #004d66 50%, #003040 100%)',
      borderTop: '1px solid rgba(0,212,255,0.4)',
      color: '#00d4ff',
      textShadow: '0 0 8px rgba(0,212,255,0.7)',
      fontSize: '13px',
      fontWeight: 700,
      fontFamily: 'var(--font-display)',
      letterSpacing: '0.1em',
    };
  } else if (square.isMarked && isWinning) {
    stateStyle = {
      background: 'linear-gradient(135deg, #2a1d00 0%, #3d2b00 50%, #2a1d00 100%)',
      borderTop: '1px solid rgba(245,197,24,0.5)',
      color: '#f5c518',
      textShadow: '0 0 8px rgba(245,197,24,0.6)',
      animation: 'chrome-pulse 2s ease-in-out infinite',
      boxShadow: '0 0 12px rgba(245,197,24,0.4)',
    };
  } else if (square.isMarked) {
    stateStyle = {
      background: 'linear-gradient(135deg, #091828 0%, #0d2035 50%, #091828 100%)',
      borderTop: '1px solid rgba(0,160,192,0.4)',
      color: '#00d4ff',
      textShadow: '0 0 6px rgba(0,212,255,0.4)',
      boxShadow: 'inset 0 0 12px rgba(0,212,255,0.08)',
    };
  } else {
    stateStyle = {
      background: 'linear-gradient(160deg, #1c2133 0%, #181d2a 100%)',
      borderTop: '1px solid rgba(200,220,255,0.08)',
      color: '#8899bb',
    };
  }

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      style={{ ...baseStyle, ...stateStyle }}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free space' : square.text}
    >
      <span style={{ wordBreak: 'break-word', hyphens: 'auto' } as React.CSSProperties}>
        {square.text}
      </span>
      {square.isMarked && !square.isFreeSpace && (
        <span
          style={{
            position: 'absolute',
            top: '3px',
            right: '4px',
            fontSize: '9px',
            color: isWinning ? '#f5c518' : '#00d4ff',
            fontWeight: 700,
          }}
        >
          ✦
        </span>
      )}
    </button>
  );
}
