interface BingoModalProps {
  onDismiss: () => void;
}

export function BingoModal({ onDismiss }: BingoModalProps) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 z-50"
      style={{ background: 'rgba(5, 7, 10, 0.85)', backdropFilter: 'blur(6px)' }}
    >
      <div
        className="max-w-xs w-full text-center rounded-xl p-8"
        style={{
          background: 'linear-gradient(160deg, #1c2133 0%, #20263a 40%, #181d2a 100%)',
          border: '1px solid #2a2f3d',
          borderTop: '1px solid rgba(245,197,24,0.25)',
          boxShadow: '0 0 0 1px rgba(200,220,255,0.05), 0 0 40px rgba(245,197,24,0.2), 0 24px 60px rgba(0,0,0,0.8)',
          animation: 'chrome-appear 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        }}
      >
        {/* Star decoration */}
        <div className="flex justify-center gap-2 mb-4">
          {['★', '★', '★'].map((s, i) => (
            <span
              key={i}
              style={{
                color: '#f5c518',
                fontSize: i === 1 ? '24px' : '14px',
                opacity: i === 1 ? 1 : 0.5,
                textShadow: '0 0 10px rgba(245,197,24,0.8)',
                alignSelf: 'center',
              }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* BINGO heading */}
        <h2
          className="text-5xl font-black tracking-widest mb-1 uppercase"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(180deg, #fff5c0 0%, #f5c518 50%, #8c6f0a 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: 'none',
            filter: 'drop-shadow(0 0 12px rgba(245,197,24,0.5))',
          }}
        >
          BINGO!
        </h2>

        <p
          className="text-sm tracking-widest uppercase mb-8 mt-2"
          style={{ color: '#5a6a85', fontFamily: 'var(--font-display)', fontSize: '10px' }}
        >
          You completed a line
        </p>

        {/* Divider */}
        <div
          className="h-px w-full mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(245,197,24,0.3), transparent)' }}
        />

        <button
          onClick={onDismiss}
          className="w-full py-3 px-6 rounded-lg text-sm font-bold tracking-widest uppercase transition-all duration-150 active:scale-[0.97]"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #007fa0 0%, #00d4ff 50%, #007fa0 100%)',
            color: '#0b0d11',
            boxShadow: '0 0 10px rgba(0,212,255,0.45), 0 0 24px rgba(0,212,255,0.18), inset 0 1px 0 rgba(255,255,255,0.2)',
            border: 'none',
            letterSpacing: '0.15em',
          }}
        >
          Keep Playing
        </button>
      </div>
    </div>
  );
}
