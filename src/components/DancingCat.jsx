import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

const NOTES = ['♪', '♫', '♬', '♩'];

export default function DancingCat({ isPlaying, speed }) {
  const animClass = [
    'dancing',
    speed === 'slow' ? 'speed-slow' : speed === 'fast' ? 'speed-fast' : '',
    !isPlaying ? 'paused' : '',
  ].filter(Boolean).join(' ');

  const noteAnimStyle = (i) => ({
    position: 'absolute',
    fontSize: '1.8rem',
    animation: `noteFloat${(i % 3) + 1} ${1.5 + i * 0.4}s ease-out infinite`,
    animationDelay: `${i * 0.5}s`,
    animationPlayState: isPlaying ? 'running' : 'paused',
    top: '10%',
    left: i % 2 === 0 ? '10%' : '70%',
    color: ['#FF69B4', '#FFD700', '#87CEEB', '#98FB98'][i % 4],
    pointerEvents: 'none',
    userSelect: 'none',
  });

  const shadowStyle = {
    width: '120px',
    height: '20px',
    background: 'rgba(0,0,0,0.2)',
    borderRadius: '50%',
    margin: '0 auto',
    animation: 'shadowPulse 1.2s ease-in-out infinite',
    animationPlayState: isPlaying ? 'running' : 'paused',
  };

  if (speed === 'slow') shadowStyle.animationDuration = '2.4s';
  if (speed === 'fast') shadowStyle.animationDuration = '0.6s';

  return (
    <div style={{ position: 'relative', display: 'inline-block', textAlign: 'center' }}>
      {NOTES.map((note, i) => (
        <span key={i} style={noteAnimStyle(i)}>{note}</span>
      ))}

      <img
        src={catSvg}
        alt="Dancing cat"
        className={animClass}
        style={{
          width: 'clamp(150px, 30vw, 260px)',
          height: 'auto',
          display: 'block',
          cursor: 'pointer',
          filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.25))',
        }}
      />

      <div style={shadowStyle} />
    </div>
  );
}
