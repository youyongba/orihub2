/**
 * @file pages/games/index.jsx
 * @description ③ 游戏互动大厅 — 5 款全屏小游戏列表。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Check } from 'lucide-react';
import { setGamesFilter } from '../../actions/games/index.js';
import { GAMES } from '../../data/oriHubData.js';
import { selectCompletedGames } from '../../selectors.js';
import SafeImage from '../../components/common/SafeImage.jsx';

const FILTERS = [
  { id: 'all', label: '全部游戏' },
  { id: 'pending', label: '待挑战' },
  { id: 'completed', label: '已通关' },
];

export default function GamesPage() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.games.filter);
  const completedGames = useSelector(selectCompletedGames);

  const visibleGames = GAMES.filter((g) => {
    const done = completedGames.includes(g.id);
    if (filter === 'pending') return !done;
    if (filter === 'completed') return done;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">游戏互动</h1>
          <p className="text-sm text-neutral-500 mt-1">
            已通关 {completedGames.length} / {GAMES.length} · 完成全部额外获 +5 游戏币
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-neutral-200/70 dark:bg-neutral-800 rounded-xl self-start">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => dispatch(setGamesFilter(f.id))}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                filter === f.id
                  ? 'bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {visibleGames.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
          <p className="text-sm text-neutral-500">当前筛选条件下暂无游戏</p>
          <button
            type="button"
            onClick={() => dispatch(setGamesFilter('all'))}
            className="mt-4 px-4 py-2 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-semibold cursor-pointer"
          >
            查看全部游戏
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleGames.map((game) => {
            const done = completedGames.includes(game.id);
            return (
              <Link
                key={game.id}
                to={`/games/${game.id}`}
                className="group rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden flex flex-col hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <SafeImage
                  src={game.image}
                  alt={game.title}
                  className="aspect-[16/10] w-full"
                  imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 mb-2">
                    <span>{game.subtitle}</span>
                    <span className="tabular-nums font-medium">
                      {done ? '已通关' : `+${game.rewardCoins} 币`}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight">{game.title}</h2>
                  <p className="text-sm text-neutral-500 mt-1.5 leading-relaxed flex-1">
                    {game.desc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold">
                    <span>{done ? '再次挑战' : '进入挑战'}</span>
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
      )}
    </div>
  );
}
