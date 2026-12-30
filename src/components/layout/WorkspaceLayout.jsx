/**
 * @file WorkspaceLayout.jsx
 * @description 沉浸式布局：用于游戏进行页、加载页与全屏品牌空间。
 */

import { Outlet } from 'react-router';

export default function WorkspaceLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
      <Outlet />
    </div>
  );
}
