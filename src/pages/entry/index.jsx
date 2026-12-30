/**
 * @file pages/entry/index.jsx
 * @description ① 登录流程 — 小程序入口 ORI HUB（下拉入口示意）。
 */

import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, ChevronLeft, Compass, Layers, Search } from 'lucide-react';
import { markEntryEntered, setEntrySearch } from '../../actions/entry/index.js';
import OriBrandMark from '../../components/common/OriBrandMark.jsx';

const RECENT_ITEMS = [
  { id: 'center', label: '绿尾中心', sub: '品牌空间', to: '/spaces/center' },
  { id: 'workshop', label: '创享工坊', sub: '涂鸦定制', to: '/spaces/workshop' },
];

const HOT_ITEMS = [
  { id: 'games', title: '找 STAN 绿尾闯关', desc: '5 款挑战赢取限定游戏币', to: '/loading' },
  { id: 'spaces', title: '品牌任务去空间', desc: '打卡影展、酒店与线下巡展', to: '/spaces' },
];

export default function EntryPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchQuery = useSelector((state) => state.entry.searchQuery);

  const handleEnter = () => {
    dispatch(markEntryEntered());
    navigate('/loading');
  };

  return (
    <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950 flex flex-col">
      <div className="h-14 px-4 sm:px-6 max-w-4xl w-full mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white min-h-[44px]"
        >
          <ChevronLeft className="w-4 h-4" />
          返回地图
        </Link>
        <span className="text-xs text-neutral-500">小程序下拉入口 · 示意</span>
      </div>

      <div className="flex-1 flex items-start sm:items-center justify-center px-4 pb-12">
        <div className="w-full max-w-2xl bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 sm:p-10 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold tracking-tight">发现</h1>
            <OriBrandMark compact />
          </div>

          <div className="relative mb-8">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => dispatch(setEntrySearch(e.target.value))}
              placeholder="搜索 ORI HUB、绿尾中心或活动名称"
              className="w-full pl-10 pr-4 py-3 text-sm bg-neutral-100 dark:bg-neutral-800 rounded-xl border-none focus:outline-2 focus:outline-neutral-900 dark:focus:outline-white"
            />
          </div>

          <div className="mb-8">
            <p className="text-xs font-medium text-neutral-500 mb-3">最近使用</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={handleEnter}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 transition-transform active:scale-[0.98] cursor-pointer"
              >
                <Compass className="w-5 h-5" />
                <span className="text-xs font-semibold">ORI HUB</span>
                <span className="text-[11px] opacity-70">主入口</span>
              </button>
              {RECENT_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/70 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors border border-neutral-200 dark:border-neutral-700"
                >
                  <Layers className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
                  <span className="text-xs font-medium">{item.label}</span>
                  <span className="text-[11px] text-neutral-500">{item.sub}</span>
                </Link>
              ))}
              <Link
                to="/tasks"
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/70 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors border border-neutral-200 dark:border-neutral-700"
              >
                <ArrowRight className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
                <span className="text-xs font-medium">任务中心</span>
                <span className="text-[11px] text-neutral-500">领游戏币</span>
              </Link>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-xs font-medium text-neutral-500 mb-3">热门活动</p>
            <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
              {HOT_ITEMS.filter(
                (item) =>
                  !searchQuery.trim() ||
                  item.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
                  item.desc.toLowerCase().includes(searchQuery.trim().toLowerCase())
              ).map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="flex items-center justify-between gap-4 py-4 hover:opacity-75 transition-opacity"
                >
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-neutral-500 mt-0.5">{item.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-400 shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleEnter}
            className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer"
          >
            立即进入 ORI HUB
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-neutral-500">
            <Link to="/auth" className="hover:text-neutral-900 dark:hover:text-white hover:underline">
              直达会员授权页
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/scene-select" className="hover:text-neutral-900 dark:hover:text-white hover:underline">
              直达选择场景页
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/" className="hover:text-neutral-900 dark:hover:text-white hover:underline">
              跳过并打开地图
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
