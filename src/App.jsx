import { useAnimation } from './hooks/useAnimation';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import './styles/global.css';
import './styles/animations.css';

export default function App() {
  const { isPlaying, speed, toggle, changeSpeed } = useAnimation();

  const pageStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #533483 100%)',
    backgroundSize: '400% 400%',
    animation: 'bgPulse 8s ease infinite',
    padding: '20px',
  };

  const cardStyle = {
    background: 'rgba(255,255,255,0.08)',
    backdropFilter: 'blur(20px)',
    borderRadius: '32px',
    padding: 'clamp(24px, 5vw, 60px)',
    textAlign: 'center',
    border: '1px solid rgba(255,255,255,0.15)',
    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
    maxWidth: '560px',
    width: '100%',
  };

  const titleStyle = {
    fontSize: 'clamp(1.6rem, 5vw, 2.8rem)',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #FFD700, #FF69B4, #87CEEB)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '8px',
  };

  const subtitleStyle = {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 'clamp(0.85rem, 2vw, 1rem)',
    marginBottom: '36px',
    letterSpacing: '0.5px',
  };

  const statusStyle = {
    marginTop: '20px',
    color: 'rgba(255,255,255,0.5)',
    fontSize: '0.85rem',
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>🐱 댄싱 캣!</h1>
        <p style={subtitleStyle}>고양이가 신나게 춤을 춥니다 🎵</p>

        <DancingCat isPlaying={isPlaying} speed={speed} />

        <AnimationControls
          isPlaying={isPlaying}
          speed={speed}
          onToggle={toggle}
          onSpeedChange={changeSpeed}
        />

        <p style={statusStyle}>
          {isPlaying ? `🎶 춤추는 중... (${speed === 'slow' ? '느린' : speed === 'fast' ? '빠른' : '보통'} 속도)` : '😴 쉬는 중...'}
        </p>
      </div>
    </div>
  );
}
