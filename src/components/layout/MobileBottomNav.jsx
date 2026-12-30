/**
 * @file MobileBottomNav.jsx
 * @description 移动端 H5 固定底部导航栏（严格控制高度 <= 60px，符合 15% 吸底上限）。
 */

import { NavLink } from 'react-router';
import { Compass, Gamepad2, Layers, ListChecks, Users } from 'lucide-react';

const ITEMS = [
  { to: '/', label: '地图', icon: Compass, end: true },
  { to: '/games', label: '游戏', icon: Gamepad2 },
  { to: '/spaces', label: '空间', icon: Layers },
  { to: '/tasks', label: '任务', icon: ListChecks },
  { to: '/invite', label: '邀请', icon: Users },
];

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="主导航"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md border-t border-neutral-200 dark:border-neutral-800 safe-bottom"
    >
      <div className="grid grid-cols-5 h-14 items-center">
        {ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center min-h-[44px] gap-0.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'text-neutral-950 dark:text-white'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.4 : 1.75} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
