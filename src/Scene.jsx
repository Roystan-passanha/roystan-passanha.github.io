// The picture inside the hero pill: a floating island at sunset whose skyline is a bar chart
// and whose waterfall is a stream of data points. Drawn in SVG, moved with CSS only.
const BARS = [38, 62, 48, 84, 70, 108, 92, 128];
const DROPS = Array.from({ length: 14 }, (_, i) => ({ x: 206 + (i % 3) * 7, delay: -(i * 0.42), size: 2 + (i % 3) }));

export default function Scene() {
  return (
    <svg className="scene" viewBox="0 0 400 620" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A floating island at sunset. Its skyline is a bar chart and a stream of data points falls from it like a waterfall.">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1a5e" />
          <stop offset="0.34" stopColor="#7a3fb8" />
          <stop offset="0.62" stopColor="#f0705a" />
          <stop offset="0.84" stopColor="#ffb56b" />
          <stop offset="1" stopColor="#ffe3b0" />
        </linearGradient>
        <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6d8" />
          <stop offset="0.55" stopColor="#ffd08a" />
          <stop offset="1" stopColor="#ffb56b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2a63" />
          <stop offset="1" stopColor="#1d1338" />
        </linearGradient>
        <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1d6" />
          <stop offset="1" stopColor="#ff9d6c" />
        </linearGradient>
        <linearGradient id="fall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="400" height="620" fill="url(#sky)" />
      <g className="scene__stars" fill="#fff">
        {[[52, 60], [118, 34], [300, 52], [344, 118], [72, 150], [250, 96], [176, 70], [330, 190]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 ? 1.2 : 1.9} style={{ animationDelay: `${-i * 0.7}s` }} />
        ))}
      </g>
      <circle cx="286" cy="430" r="120" fill="url(#sun)" />

      <g className="scene__clouds scene__clouds--far" fill="#ffd9c2" opacity="0.55">
        <ellipse cx="60" cy="470" rx="90" ry="20" /><ellipse cx="250" cy="492" rx="130" ry="24" /><ellipse cx="470" cy="474" rx="100" ry="20" /><ellipse cx="640" cy="490" rx="120" ry="22" />
      </g>

      <g className="scene__island">
        <path className="scene__trend" d="M96 250 L130 232 L164 242 L198 204 L232 214 L266 172 L304 150" fill="none" stroke="#fff6d8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="304" cy="150" r="5" fill="#fff6d8" />
        {BARS.map((h, i) => (
          <rect key={i} className="scene__bar" x={92 + i * 27} y={300 - h} width="17" height={h} rx="5" fill="url(#bar)" style={{ animationDelay: `${0.25 + i * 0.09}s` }} />
        ))}
        <path d="M70 300 H330 C340 300 346 306 340 316 C318 352 280 372 250 392 C232 404 224 430 206 446 C192 430 180 408 158 394 C124 372 86 352 62 316 C56 306 60 300 70 300 Z" fill="url(#rock)" />
        <path d="M70 300 H330 C340 300 344 304 341 311 H61 C58 304 62 300 70 300 Z" fill="#8fd18a" />
        <rect x="200" y="311" width="22" height="150" fill="url(#fall)" />
        {DROPS.map((d, i) => (
          <circle key={i} className="scene__drop" cx={d.x} cy="316" r={d.size} fill="#fff" style={{ animationDelay: `${d.delay}s` }} />
        ))}
      </g>

      <g className="scene__clouds scene__clouds--near" fill="#fff3e6" opacity="0.92">
        <ellipse cx="40" cy="560" rx="120" ry="34" /><ellipse cx="210" cy="584" rx="150" ry="40" /><ellipse cx="400" cy="562" rx="130" ry="34" /><ellipse cx="590" cy="586" rx="150" ry="40" /><ellipse cx="770" cy="560" rx="120" ry="34" />
      </g>
    </svg>
  );
}
