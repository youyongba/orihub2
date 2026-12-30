/**
 * @file pages/spaces/partnership.jsx
 * @description ④ 品牌空间·PARTNERSHIP（双 Tab 切换 + 即将上线占位）。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Check, ChevronLeft } from 'lucide-react';
import { setPartnershipTab } from '../../actions/spaces/partnership.js';
import { completeSpace, pushNotification } from '../../actions/app.js';
import { selectCompletedSpaces } from '../../selectors.js';

export default function PartnershipSpacePage() {
  const dispatch = useDispatch();
  const tab = useSelector((state) => state.spacePartnership.tab) || 'partnership';
  const done = useSelector(selectCompletedSpaces).includes('partnership');

  const handleFollow = () => {
    if (!done) {
      dispatch(completeSpace({ spaceId: 'partnership', reward: 5 }));
    }
    dispatch(
      pushNotification({
        title: '已开启上线提醒',
        message: done ? '联名系列发布后将第一时间通知' : '已订阅联名预告并获 +5 游戏币',
        tone: 'success',
      })
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col">
      <header className="h-14 border-b border-neutral-200 dark:border-neutral-800 px-4 sm:px-6">
        <div className="max-w-3xl h-full mx-auto flex items-center justify-between">
          <Link to="/spaces" className="inline-flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white min-h-[44px]">
            <ChevronLeft className="w-4 h-4" />
            返回
          </Link>
          <span className="text-sm font-semibold tracking-wider">PARTNER SHIP</span>
          <span className="text-xs text-neutral-500">{done ? '已订阅' : '+5 币'}</span>
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col">
        <div className="grid grid-cols-2 gap-1 p-1 bg-neutral-100 dark:bg-neutral-900 rounded-xl mb-10">
          {[
            { id: 'partnership', label: 'PARTNERSHIP' },
            { id: 'upcoming', label: 'PARTNER SHIP' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => dispatch(setPartnershipTab(t.id))}
              className={`h-10 rounded-lg text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 flex flex-col items-center justify-center text-center px-8 py-20">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {tab === 'partnership' ? 'PARTNER SHIP' : '合作档案筹备中'}
          </h1>
          <p className="text-sm text-neutral-500 mt-3 max-w-sm leading-relaxed">
            {tab === 'partnership'
              ? '跨界联名合作内容即将上线，届时将同步开放限量抽签与主题展陈预约。'
              : '更多联名设计师与城市文化伙伴名单将于活动第二阶段揭晓。'}
          </p>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleFollow}
            className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            {done ? (
              <>
                <Check className="w-4 h-4" strokeWidth={2.5} />
                已订阅上线提醒
              </>
            ) : (
              '敬请期待 · 订阅提醒 (+5 币)'
            )}
          </button>
          <Link
            to="/tasks"
            className="block text-center text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white mt-4"
          >
            返回任务中心查看全部进度
          </Link>
        </div>
      </main>
    </div>
  );
}
