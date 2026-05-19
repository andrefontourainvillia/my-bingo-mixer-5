interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-full p-6"
      style={{ background: 'radial-gradient(ellipse at 50% 30%, #0d1520 0%, #0b0d11 70%)' }}
    >
      <div className="text-center w-full max-w-sm">
        {/* Logo mark */}
        <div className="flex justify-center mb-6">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl"
            style={{
              background: 'linear-gradient(135deg, #0d2035 0%, #0a1828 100%)',
              boxShadow: '0 0 0 1px rgba(0,212,255,0.3), 0 0 24px rgba(0,212,255,0.2), inset 0 1px 0 rgba(200,220,255,0.1)',
            }}
          >
            🎱
          </div>
        </div>

        {/* Title */}
        <h1
          className="text-5xl font-black tracking-widest mb-1 uppercase"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(180deg, #dde8f8 0%, #8899bb 60%, #4a5a7a 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: 'none',
          }}
        >
          Bingo
        </h1>
        <h2
          className="text-2xl font-bold tracking-[0.4em] mb-8 uppercase"
          style={{
            fontFamily: 'var(--font-display)',
            color: '#00d4ff',
            textShadow: '0 0 12px rgba(0,212,255,0.6)',
            letterSpacing: '0.5em',
          }}
        >
          Mixer
        </h2>

        {/* Divider */}
        <div
          className="h-px w-full mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, #2a2f3d 20%, #00d4ff44 50%, #2a2f3d 80%, transparent)' }}
        />

        {/* How to play card */}
        <div
          className="rounded-lg p-5 mb-8 text-left"
          style={{
            background: 'var(--chrome-gradient)',
            border: '1px solid #2a2f3d',
            borderTop: '1px solid rgba(200,220,255,0.12)',
            boxShadow: 'inset 0 1px 0 rgba(200,220,255,0.06)',
          }}
        >
          <h3
            className="text-xs font-bold tracking-[0.2em] uppercase mb-4"
            style={{ color: '#00d4ff', fontFamily: 'var(--font-display)' }}
          >
            How to play
          </h3>
          <ul className="space-y-3">
            {[
              ['01', 'Find people who match the squares'],
              ['02', 'Tap a square when you find a match'],
              ['03', 'Get 5 in a row to win!'],
            ].map(([num, text]) => (
              <li key={num} className="flex items-start gap-3">
                <span
                  className="text-xs font-bold shrink-0 mt-0.5"
                  style={{ color: '#5a6a85', fontFamily: 'var(--font-display)' }}
                >
                  {num}
                </span>
                <span className="text-sm" style={{ color: '#8899bb' }}>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="w-full py-4 px-8 rounded-lg text-base font-bold tracking-widest uppercase transition-all duration-150 active:scale-[0.98]"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #007fa0 0%, #00d4ff 50%, #007fa0 100%)',
            color: '#0b0d11',
            boxShadow: '0 0 10px rgba(0,212,255,0.45), 0 0 24px rgba(0,212,255,0.18), inset 0 1px 0 rgba(255,255,255,0.2)',
            border: 'none',
            letterSpacing: '0.2em',
          }}
        >
          Start Game
        </button>

        <p className="mt-4 text-xs tracking-widest" style={{ color: '#3a4558' }}>FIND YOUR PEOPLE</p>
      </div>
    </div>
  );
}
