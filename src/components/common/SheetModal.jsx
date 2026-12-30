/**
 * @file SheetModal.jsx
 * @description 统一弹窗/底部抽屉组件：支持点击空白遮罩关闭与键盘 Escape 关闭。
 */

import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function SheetModal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-md',
  dark = false,
  showClose = true,
}) {
  useEffect(() => {
    if (!open || typeof window === 'undefined') return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${maxWidth} rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col ${
          dark
            ? 'bg-neutral-950 text-white border border-neutral-800'
            : 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-800'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0">
          <span className={`w-10 h-1 rounded-full ${dark ? 'bg-neutral-700' : 'bg-neutral-300 dark:bg-neutral-700'}`} />
        </div>

        {(title || showClose) && (
          <div className="flex items-start justify-between gap-4 px-5 pt-4 sm:pt-5 pb-2 shrink-0">
            <div className="min-w-0">
              {title && <h2 className="text-lg font-semibold tracking-tight leading-snug">{title}</h2>}
              {subtitle && (
                <p className={`text-xs mt-1 ${dark ? 'text-neutral-400' : 'text-neutral-500 dark:text-neutral-400'}`}>
                  {subtitle}
                </p>
              )}
            </div>
            {showClose && onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭弹窗"
                className={`min-w-[40px] min-h-[40px] -mr-2 -mt-1 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  dark
                    ? 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        <div className="px-5 pb-6 pt-2 overflow-y-auto h5-scroll safe-bottom">{children}</div>
      </div>
    </div>
  );
}
