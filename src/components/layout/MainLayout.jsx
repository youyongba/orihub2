/**
 * @file MainLayout.jsx
 * @description 主布局：遵循三段式顶栏规范（品牌名 / 5个单行导航链接 / 单一主操作按钮）+ 移动端底部导航。
 */

import { Link, NavLink, Outlet } from 'react-router';
import { useSelector } from 'react-redux';
import { selectCoins } from '../../selectors.js';
import { TOP_NAV_ITEMS } from '../../routes.meta.js';
import OriBrandMark from '../common/OriBrandMark.jsx';
import MobileBottomNav from './MobileBottomNav.jsx';

export default function MainLayout() {
  const coins = useSelector(selectCoins);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
      <header className="sticky top-0 z-30 h-14 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 safe-top">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <Link to="/" className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4">
            <OriBrandMark />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600 dark:text-neutral-400">
            {TOP_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-neutral-950 dark:text-white border-b-2 border-neutral-950 dark:border-white'
                      : 'hover:text-neutral-950 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/tasks"
              className="text-xs font-semibold tabular-nums text-neutral-700 dark:text-neutral-200 whitespace-nowrap shrink-0 hover:underline"
              title="查看我的游戏币与任务"
            >
              游戏币 {coins}
            </Link>
            <Link
              to="/entry"
              className="px-4 py-2 text-xs font-medium bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 rounded-full hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              登录流程
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-16 md:pb-8">
        <Outlet />
      </main>

      <MobileBottomNav />
    </div>
  );
}
