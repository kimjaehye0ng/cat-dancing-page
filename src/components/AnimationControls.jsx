export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  const btnBase = {
    border: 'none',
    borderRadius: '50px',
    padding: '12px 28px',
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    letterSpacing: '0.5px',
  };

  const playBtn = {
    ...btnBase,
    background: isPlaying
      ? 'linear-gradient(135deg, #FF6B9D, #FF4081)'
      : 'linear-gradient(135deg, #43E97B, #38F9D7)',
    color: 'white',
    boxShadow: isPlaying
      ? '0 4px 15px rgba(255,64,129,0.4)'
      : '0 4px 15px rgba(67,233,123,0.4)',
    minWidth: '140px',
  };

  const speeds = [
    { value: 'slow', label: '🐢 느리게' },
    { value: 'normal', label: '😺 보통' },
    { value: 'fast', label: '🚀 빠르게' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginTop: '32px' }}>
      <button
        style={playBtn}
        onClick={onToggle}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {speeds.map(({ value, label }) => (
          <button
            key={value}
            style={{
              ...btnBase,
              padding: '8px 20px',
              fontSize: '0.9rem',
              background: speed === value
                ? 'linear-gradient(135deg, #667EEA, #764BA2)'
                : 'rgba(255,255,255,0.2)',
              color: speed === value ? 'white' : 'rgba(255,255,255,0.8)',
              border: speed === value ? 'none' : '1px solid rgba(255,255,255,0.3)',
              boxShadow: speed === value ? '0 4px 12px rgba(102,126,234,0.4)' : 'none',
            }}
            onClick={() => onSpeedChange(value)}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
            aria-pressed={speed === value}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
