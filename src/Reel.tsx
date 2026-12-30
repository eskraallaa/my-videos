import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import durations from './durations.json';
import {Fighter} from './Fighter';

const FONT = '"Noto Sans Arabic", sans-serif';
export const sceneFrames = () => (durations as number[]).map((d) => Math.max(105, Math.ceil(d * 30) + 40));
const END = 75;
export const totalFrames = (s: number[]) => s.reduce((a, b) => a + b, 0) + END;

const captions = [
  'هادا White.\nكيلعب فري فاير حتى كينسى راسو',
  'ولكن الصاعقة\nضربات ليه التيليفون!',
  'White: أويلي!\nوليت أرنب كحل!',
  'حمزة: هاد الحومة\nديالي أنا!',
  'White: آجي!\nآجي نوريك!',
];

const HERO = {jacket: '#f4f4f8', shade: '#c9c9d6', hair: '#f8f8ff', eye: '#19b9ff'};
const RABBIT = {jacket: '#15131c', shade: '#08070c', hair: '#f8f8ff', eye: '#ff2e63', rabbit: true};
const RIVAL = {jacket: '#d7332f', shade: '#97201f', hair: '#e8551e', eye: '#ffb000'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Town: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1b1446" />
        <stop offset="0.45" stopColor="#7b2f6b" />
        <stop offset="0.75" stopColor="#ee6c4d" />
        <stop offset="1" stopColor="#ffc36b" />
      </linearGradient>
    </defs>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#sky)" />
    <circle cx={560} cy={780} r={200} fill="#ffe29a" />
    <rect x={680} y={450} width={120} height={700} fill="#5a2a55" />
    <path d="M700 450Q740 370 780 450Z" fill="#5a2a55" />
    {[[-40, 800, 270], [230, 930, 180], [410, 1000, 240], [790, 880, 330]].map(([x, y, w]) => (
      <g key={x}>
        <rect x={x} y={y} width={w} height={1500 - y} fill="#3b1c45" />
        {[0, 1].map((r) => [0, 1].map((c) => (
          <path key={`${r}${c}`} d={`M${x + 45 + c * 90} ${y + 140 + r * 150}v-55q22 -43 44 0v55Z`} fill="#ffcf6e" />
        )))}
      </g>
    ))}
    <rect x={-100} y={1420} width={1280} height={600} fill="#6b3b32" />
    {[1470, 1560, 1680, 1830].map((y) => <path key={y} d={`M-100 ${y}H1180`} stroke="#4a2622" strokeWidth={6} />)}
  </g>
);

const Star: React.FC<{x: number; y: number; r: number; color: string}> = ({x, y, r, color}) => (
  <polygon
    points={Array.from({length: 24}, (_, i) => {
      const q = i % 2 === 0 ? r : r * 0.45;
      return `${x + Math.cos((i * Math.PI) / 12) * q},${y + Math.sin((i * Math.PI) / 12) * q}`;
    }).join(' ')}
    fill="#fff" stroke={color} strokeWidth={14}
  />
);

const Phone: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke="#140b1e" strokeWidth={9}>
    <rect x={-85} y={-45} width={170} height={90} rx={18} fill="#222" />
    <rect x={-65} y={-30} width={130} height={60} fill="#5ee7ff" stroke="none" />
  </g>
);

const Bolt: React.FC = () => (
  <path d="M640 -100L470 560H600L430 1100L760 440H610L780 -100Z" fill="#fff36b" stroke="#fff" strokeWidth={16} />
);

const Scene: React.FC<{i: number; len: number}> = ({i, len}) => {
  const f = useCurrentFrame();
  const talking = f > 8 && f < 8 + (durations as number[])[i] * 30 && Math.floor(f / 4) % 2 === 0;
  const hit = i === 1 ? 30 : i === 4 ? 45 : -100;
  const shake = f > hit && f < hit + 18 ? Math.sin(f * 2.5) * 25 : 0;
  const zoom = interpolate(f, [0, len], [1, 1.08], clamp);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{transform: `translateX(${shake}px) scale(${zoom})`}}>
        <Town />
        {i === 0 && <Fighter {...HERO} x={interpolate(f, [0, len], [180, 620], clamp)} y={1150 + Math.abs(Math.sin(f / 5)) * -30} mouth={false} />}
        {i === 0 && <Phone x={interpolate(f, [0, len], [180, 620], clamp) + 250} y={1100} />}
        {i === 1 && (
          <>
            <Fighter {...(f < 42 ? HERO : RABBIT)} x={540} mouth={f > 30 && f < 50} />
            {f < 30 && <Phone x={790} y={1100} />}
            {f > 26 && f < 42 && <Bolt />}
            {f >= 30 && f < 60 && <Star x={540} y={1100} r={interpolate(f, [30, 58], [80, 620], clamp)} color="#8b5cff" />}
          </>
        )}
        {i === 2 && (
          <>
            <circle cx={540} cy={1100} r={480} fill="#8b5cff" opacity={0.35 + 0.1 * Math.sin(f / 3)} />
            <Fighter {...RABBIT} x={540} y={1150 - Math.abs(Math.sin(f / 9)) * 220} scale={1.1} mouth={talking} />
          </>
        )}
        {i === 3 && (
          <>
            <circle cx={540} cy={1100} r={520} fill="#ff5a1f" opacity={0.35 + 0.1 * Math.sin(f / 3)} />
            <Fighter {...RIVAL} x={540} scale={interpolate(f, [0, 15], [0.6, 1.25], clamp)} mouth={talking} />
          </>
        )}
        {i === 4 && (
          <>
            <Fighter {...RIVAL} x={interpolate(f, [45, 70], [850, 1500], clamp)} y={interpolate(f, [45, 70], [1150, 500], clamp)} flip={-1} mouth={f > 45} />
            <Fighter {...RABBIT} x={200} mouth={talking} stretch={interpolate(f, [30, 45, 70], [0, 340, 120], clamp)} />
            {f > 45 && f < 75 && <Star x={770} y={1110} r={220} color="#ffd23f" />}
          </>
        )}
      </svg>
      <div dir="rtl" style={{position: 'absolute', top: 220, left: 60, right: 60, background: '#fff', border: '9px solid #140b1e', borderRadius: 60, padding: '30px 20px', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 66, lineHeight: 1.6, whiteSpace: 'pre-line', color: '#140b1e'}}>
        {captions[i]}
      </div>
    </AbsoluteFill>
  );
};

export const Reel: React.FC = () => {
  const frames = sceneFrames();
  let start = 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#1b1446'}}>
      <Audio src={staticFile('music.wav')} volume={0.18} />
      {frames.map((len, i) => {
        const from = start;
        start += len;
        return (
          <Sequence key={i} from={from} durationInFrames={len}>
            <Scene i={i} len={len} />
            <Sequence from={8}>
              <Audio src={staticFile(`v${i}.mp3`)} />
            </Sequence>
            {i === 1 && <Sequence from={30}><Audio src={staticFile('boom.wav')} volume={0.7} /></Sequence>}
            {i === 2 && <Sequence from={0}><Audio src={staticFile('stretch.wav')} volume={0.5} /></Sequence>}
            {i === 4 && <Sequence from={45}><Audio src={staticFile('boom.wav')} volume={0.8} /></Sequence>}
          </Sequence>
        );
      })}
      <Sequence from={start} durationInFrames={END}>
        <AbsoluteFill style={{backgroundColor: '#140b1e', justifyContent: 'center', alignItems: 'center', color: '#ffd23f', fontFamily: FONT, fontWeight: 700, fontSize: 130}}>
          <div dir="rtl">يتبع... 🔥</div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
