/**
 * @file DoodleGraphic.jsx
 * @description 创享工坊涂鸦图形与模拟二维码矢量组件。
 */

export function DoodleIcon({ id, size = 40, color = 'currentColor' }) {
  switch (id) {
    case 'smile':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={color} strokeWidth="2.8" />
          <circle cx="23.5" cy="26" r="2.8" fill={color} />
          <circle cx="40.5" cy="26" r="2.8" fill={color} />
          <path d="M21 37C24 43 40 43 43 37" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'wave':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M8 38L20 22L32 36L44 18L56 32" stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 46H52" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'court':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="10" y="14" width="44" height="36" stroke={color} strokeWidth="2.8" rx="2" />
          <line x1="32" y1="14" x2="32" y2="50" stroke={color} strokeWidth="2.4" />
          <line x1="10" y1="32" x2="54" y2="32" stroke="#166534" strokeWidth="2.4" />
          <circle cx="32" cy="32" r="6" stroke={color} strokeWidth="2.4" />
        </svg>
      );
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M32 8L37 27L56 32L37 37L32 56L27 37L8 32L27 27L32 8Z" stroke={color} strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="4" fill="#166534" />
        </svg>
      );
    case 'heel':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M14 40C14 26 24 14 38 14C46 14 52 19 52 28C52 38 42 48 28 48H14V40Z" stroke={color} strokeWidth="2.8" />
          <path d="M22 38H44" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
          <text x="24" y="30" fontSize="9" fontWeight="700" fill={color}>STAN</text>
        </svg>
      );
    case 'grid':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          {[20, 32, 44].map((x) =>
            [20, 32, 44].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" fill={x === 32 && y === 32 ? '#166534' : color} />
            ))
          )}
        </svg>
      );
  }
}

export function MockQrCode({ size = 148 }) {
  const cells = [
    1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,
    1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1,
    1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1,
    1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1,
    1,0,1,1,1,0,1,0,0,0,1,0,1,1,1,0,1,
    1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1,
    1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,
    0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,
    1,0,1,1,0,1,1,1,0,1,1,0,1,0,1,1,0,
    0,1,0,1,1,0,0,0,1,0,0,1,0,1,1,0,1,
    1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,0,0,
    1,0,0,0,0,0,1,0,0,1,1,0,1,1,0,1,1,
    1,0,1,1,1,0,1,0,1,0,0,1,0,0,1,0,1,
    1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,1,0,
    1,0,1,1,1,0,1,0,0,0,1,1,0,1,0,1,1,
    1,0,0,0,0,0,1,0,1,1,0,0,1,0,1,0,0,
    1,1,1,1,1,1,1,0,1,0,1,1,0,1,1,1,1,
  ];
  const n = 17;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${n} ${n}`}
      className="bg-white p-2 rounded-lg border border-neutral-200"
      aria-label="二维码"
    >
      {cells.map((v, idx) =>
        v ? (
          <rect
            key={idx}
            x={idx % n}
            y={Math.floor(idx / n)}
            width="0.96"
            height="0.96"
            rx="0.12"
            fill="#111111"
          />
        ) : null
      )}
      <rect x="6.6" y="6.6" width="3.8" height="3.8" rx="0.6" fill="#FFFFFF" />
      <rect x="7.4" y="7.4" width="2.2" height="2.2" rx="0.3" fill="#166534" />
    </svg>
  );
}
