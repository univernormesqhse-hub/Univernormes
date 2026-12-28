import React from 'react';
import {spring, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const TitrePrincipal: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');

  return (
    <h1
      style={{
        fontSize: 110,
        fontWeight: 800,
        color: 'white',
        textAlign: 'center',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 24,
      }}
    >
      {words.map((word, i) => {
        const enter = spring({
          frame: Math.max(0, frame - i * 5),
          fps,
          config: {mass: 0.8, stiffness: 100, damping: 12},
        });
        const translateY = interpolate(enter, [0, 1], [60, 0]);

        return (
          <span
            key={i}
            style={{
              opacity: enter,
              transform: `translateY(${translateY}px) scale(${enter})`,
              display: 'inline-block',
              color: word.includes('Excel') || word.includes('WhatsApp') ? '#EF4444' : 'white',
            }}
          >
            {word}
          </span>
        );
      })}
    </h1>
  );
};
