/**
 * @file pages/loading/index.jsx
 * @description ① 登录流程 — 加载页（进入 ORI HUB）。
 */

import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { resetLoading, setLoadingProgress } from '../../actions/loading/index.js';
import OriBrandMark from '../../components/common/OriBrandMark.jsx';

export default function LoadingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const progress = useSelector((state) => state.loading.progress);

  useEffect(() => {
    dispatch(resetLoading());
    let current = 12;
    dispatch(setLoadingProgress(current));

    const timer = window.setInterval(() => {
      current = Math.min(100, current + 18);
      dispatch(setLoadingProgress(current));
      if (current >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => navigate('/auth'), 260);
      }
    }, 220);

    return () => window.clearInterval(timer);
  }, [dispatch, navigate]);

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center text-center max-w-xs w-full">
        <div className="w-24 h-24 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 flex flex-col items-center justify-center mb-6">
          <OriBrandMark compact />
        </div>

        <p className="text-base font-semibold tracking-tight text-neutral-900 dark:text-white">
          STAN SMITH
        </p>
        <p className="text-xs text-neutral-500 mt-1 mb-6">正在进入…</p>

        <div className="w-full h-1 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-neutral-950 dark:bg-white transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs tabular-nums text-neutral-500 mt-2.5">{progress}%</p>

        <div className="mt-10 flex items-center gap-4 text-xs text-neutral-500">
          <Link to="/auth" className="hover:underline">
            立即前往授权
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/" className="hover:underline">
            返回地图
          </Link>
        </div>
      </div>
    </div>
  );
}
