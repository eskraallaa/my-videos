import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const slides = [
  {text: 'بغيتي تبدل حياتك؟', color: '#1d3557'},
  {text: 'بدا بحاجة صغيرة اليوم', color: '#2a6f5b'},
  {text: 'وعاودها غدا', color: '#8a3b2b'},
  {text: 'شنو هي الحاجة ديالك؟\nكتبها فالتعليقات 👇', color: '#3d2c5e'},
];

const Slide: React.FC<{text: string; color: string}> = ({text, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = spring({frame, fps, config: {damping: 14}});
  const opacity = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: color, justifyContent: 'center', alignItems: 'center', padding: 90}}>
      <div dir="rtl" style={{color: 'white', fontFamily: '"Noto Sans Arabic", "Noto Color Emoji", sans-serif', fontSize: 96, fontWeight: 700, lineHeight: 1.6, textAlign: 'center', whiteSpace: 'pre-line', opacity, transform: `scale(${scale})`}}>
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const Reel: React.FC = () => (
  <AbsoluteFill>
    {slides.map((s, i) => (
      <Sequence key={s.text} from={i * 75} durationInFrames={75}>
        <Slide {...s} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
