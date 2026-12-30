/**
 * @file SafeImage.jsx
 * @description  resilient 图片容器：加载失败时展示极简建筑感占位，杜绝破图。
 */

import { useState } from 'react';

export default function SafeImage({
  src,
  alt = '',
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackLabel = 'ORI HUB',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-neutral-900 text-neutral-500 dark:text-neutral-400 ${className}`}
        aria-label={alt || fallbackLabel}
      >
        <span className="text-xs font-semibold tracking-widest uppercase">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-neutral-100 dark:bg-neutral-900 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
        loading="lazy"
      />
    </div>
  );
}
