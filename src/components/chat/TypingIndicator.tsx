import { useEffect, useState } from 'react';

interface TypingIndicatorProps {
  style?: React.CSSProperties;
}

export const TypingIndicator = ({ style }: TypingIndicatorProps) => {
  const [frame, setFrame] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((f) => f + 1);
    }, 50);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '8px 12px',
      backgroundColor: '#f0f0f0',
      borderRadius: 12,
      ...style,
    }}>
      {[0, 1, 2].map((i) => {
        const bounce = Math.sin((frame + i * 4) * 0.3) * 3;
        const opacity = 0.4 + Math.abs(Math.sin((frame + i * 4) * 0.3)) * 0.6;
        return (
          <div
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#616161',
              transform: `translateY(${bounce}px)`,
              opacity,
              transition: 'transform 0.1s ease-out',
            }}
          />
        );
      })}
    </div>
  );
};
