/**
 * @file pages/notFound/index.jsx
 * @description 404 页面。
 */

import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { useDispatch } from 'react-redux';
import { setNotFoundLastPath } from '../../actions/notFound/index.js';

export default function NotFoundPage() {
  const location = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setNotFoundLastPath(location.pathname));
  }, [dispatch, location.pathname]);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs tracking-[0.2em] text-neutral-500">404</p>
      <h1 className="text-2xl font-bold tracking-tight mt-2">未找到该页面</h1>
      <p className="text-sm text-neutral-500 mt-2 max-w-sm">
        你访问的路径 <span className="font-mono text-xs">{location.pathname}</span> 不存在，请返回 ORI HUB 地图继续探索。
      </p>
      <Link
        to="/"
        className="mt-6 px-6 h-11 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold inline-flex items-center justify-center"
      >
        返回 HUB 地图
      </Link>
    </div>
  );
}
