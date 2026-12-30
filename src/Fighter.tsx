import React from 'react';

type Props = {x: number; y?: number; flip?: number; scale?: number; jacket: string; shade: string; hair: string; eye: string; mouth: boolean; stretch?: number; rabbit?: boolean};

export const Fighter: React.FC<Props> = ({x, y = 1150, flip = 1, scale = 1, jacket, shade, hair, eye, mouth, stretch = 0, rabbit = false}) => {
  const hand = 260 + stretch;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip * scale} ${scale})`} stroke="#140b1e" strokeWidth={9} strokeLinejoin="round">
      <ellipse cx={0} cy={535} rx={220} ry={34} fill="#000" opacity={0.35} stroke="none" />
      <path d="M-95 190L-190 500L-100 515L0 290L90 515L185 495L100 190Z" fill="#26263b" />
      <path d="M-200 490L-205 540H-80L-95 500Z M90 500L80 545H215L185 485Z" fill="#f2f2f2" />
      <path d="M-105 -130Q0 -170 105 -130L130 60L105 210H-105L-125 60Z" fill={jacket} />
      <path d="M-45 -148L0 -60L45 -148Z" fill="#fff" />
      <path d="M0 -60V205" fill="none" />
      <path d="M-95 -115L-200 10L-120 90L-85 50L-135 5L-60 -50Z" fill={shade} />
      <circle cx={-92} cy={75} r={38} fill="#e8ad80" />
      <path d={`M80 -120L${hand - 45} -72V-8L80 -30Z`} fill={jacket} />
      <circle cx={hand} cy={-40} r={stretch > 50 ? 70 : 48} fill="#f0b98c" />
      <path d="M-30 -195H35V-140H-30Z" fill="#d99c72" />
      <path d="M-105 -350Q-110 -230 -40 -185L15 -165L75 -205Q115 -250 108 -360Q0 -430 -105 -350Z" fill="#f0b98c" />
      {rabbit && (
        <g fill="#15131c">
          <path d="M-90 -400Q-190 -700 -100 -720Q-30 -700 -20 -420Z M20 -420Q40 -700 120 -710Q200 -680 90 -400Z" />
          <path d="M-85 -450Q-135 -650 -95 -665Q-60 -650 -50 -455Z M50 -455Q65 -645 115 -655Q150 -630 90 -450Z" fill="#ff5c9a" stroke="none" />
          <path d="M-150 -250Q-170 -470 0 -465Q170 -470 150 -250L105 -215Q140 -395 0 -390Q-140 -395 -100 -215Z" />
          <circle cx={-150} cy={190} r={55} fill="#fff" />
        </g>
      )}
      <path d="M-120 -290L-185 -350L-130 -360L-190 -450L-100 -430L-110 -530L-30 -465L20 -560L55 -465L140 -520L115 -420L190 -420L125 -360L150 -290L105 -310L85 -385L55 -335L30 -395L-5 -330L-35 -390L-65 -335L-90 -375Z" fill={hair} />
      {[-35, 55].map((ex) => (
        <g key={ex}>
          <path d={`M${ex - 30} -292Q${ex} -312 ${ex + 30} -298L${ex + 20} -268Q${ex} -260 ${ex - 22} -270Z`} fill="#fff" strokeWidth={6} />
          <ellipse cx={ex + 6} cy={-283} rx={12} ry={16} fill={eye} strokeWidth={4} />
          <circle cx={ex + 10} cy={-290} r={5} fill="#fff" stroke="none" />
        </g>
      ))}
      <path d="M-72 -335L-5 -310M25 -312L92 -340" fill="none" strokeWidth={12} />
      <path d="M14 -262L24 -240L8 -238" fill="none" strokeWidth={5} />
      <path d={mouth ? 'M-18 -222Q18 -248 52 -222Q22 -180 -18 -222Z' : 'M-12 -218Q18 -228 46 -220'} fill="#7a1f2b" strokeWidth={6} />
    </g>
  );
};
