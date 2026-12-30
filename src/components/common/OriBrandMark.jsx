/**
 * @file OriBrandMark.jsx
 * @description 极简品牌标识组件。
 */

export default function OriBrandMark({ invert = false, compact = false }) {
  const color = invert ? 'text-white' : 'text-neutral-900 dark:text-white';
  return (
    <span className={`inline-flex items-center gap-2 font-bold tracking-tight whitespace-nowrap shrink-0 ${color}`}>
      <svg
        width={compact ? 18 : 22}
        height={compact ? 18 : 22}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 3C9.6 6.2 9.4 10.6 12 14.5C14.6 10.6 14.4 6.2 12 3Z"
          fill="currentColor"
        />
        <path
          d="M4.5 9.2C5.2 12.6 7.8 15.1 11.4 16.2C9.7 12.5 7.4 10.1 4.5 9.2Z"
          fill="currentColor"
        />
        <path
          d="M19.5 9.2C16.6 10.1 14.3 12.5 12.6 16.2C16.2 15.1 18.8 12.6 19.5 9.2Z"
          fill="currentColor"
        />
        <rect x="4" y="17.2" width="16" height="1.8" rx="0.9" fill="#166534" />
      </svg>
      <span className={compact ? 'text-sm' : 'text-base'}>ORI HUB</span>
    </span>
  );
}
