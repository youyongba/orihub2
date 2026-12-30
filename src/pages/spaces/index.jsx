/**
 * @file pages/spaces/index.jsx
 * @description ④ 品牌空间总览 — 6 大沉浸式空间入口。
 */

import { Link } from 'react-router';
import { useSelector } from 'react-redux';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND_SPACES } from '../../data/oriHubData.js';
import { selectCompletedSpaces } from '../../selectors.js';
import SafeImage from '../../components/common/SafeImage.jsx';

export default function SpacesIndexPage() {
  const completedSpaces = useSelector(selectCompletedSpaces);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="mb-7">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">品牌空间</h1>
        <p className="text-sm text-neutral-500 mt-1">
          已打卡 {completedSpaces.length} / {BRAND_SPACES.length} · 浏览每个空间可领取 +5 游戏币
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BRAND_SPACES.map((space) => {
          const done = completedSpaces.includes(space.id);
          return (
            <Link
              key={space.id}
              to={space.route}
              className="group rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
            >
              <SafeImage
                src={space.image}
                alt={space.title}
                className="aspect-[4/3] w-full"
                imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-neutral-500 mb-1.5">{space.kicker}</p>
                <h2 className="text-lg font-semibold tracking-tight">{space.title}</h2>
                <p className="text-sm text-neutral-500 mt-1.5 leading-relaxed flex-1">
                  {space.desc}
                </p>
                <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold">
                  <span>{done ? '已打卡完成' : `进入领取 +${space.rewardCoins} 币`}</span>
                  {done ? (
                    <Check className="w-4 h-4 text-[#166534] dark:text-emerald-400" strokeWidth={2.5} />
                  ) : (
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
