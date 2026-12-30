/**
 * @file pages/tasks/index.jsx
 * @description ⑤ 任务列表 — 任务中心（登录任务 / 5 大游戏 / 6 大品牌空间 / 5/5 额外 +5 币 / 红包雨 / 邀请 / 企微）。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Check, Gift } from 'lucide-react';
import { setTasksActiveGroup } from '../../actions/tasks/index.js';
import { claimGameBundle, pushNotification, resetProgress } from '../../actions/app.js';
import { BRAND_SPACES, GAMES } from '../../data/oriHubData.js';
import {
  selectCoinRainClaimedToday,
  selectCoins,
  selectCompletedGames,
  selectCompletedSpaces,
  selectGameBundleClaimed,
  selectIsAuthorized,
  selectProgressSummary,
  selectWecomAdded,
} from '../../selectors.js';

const GROUPS = [
  { id: 'all', label: '全部任务' },
  { id: 'login', label: '登录' },
  { id: 'game', label: '游戏挑战' },
  { id: 'space', label: '品牌空间' },
  { id: 'social', label: '好友与企微' },
];

export default function TasksPage() {
  const dispatch = useDispatch();
  const activeGroup = useSelector((state) => state.tasks.activeGroup) || 'all';
  const coins = useSelector(selectCoins);
  const isAuthorized = useSelector(selectIsAuthorized);
  const completedGames = useSelector(selectCompletedGames);
  const completedSpaces = useSelector(selectCompletedSpaces);
  const rainClaimed = useSelector(selectCoinRainClaimedToday);
  const bundleClaimed = useSelector(selectGameBundleClaimed);
  const wecomAdded = useSelector(selectWecomAdded);
  const summary = useSelector(selectProgressSummary);

  const canClaimBundle = completedGames.length >= GAMES.length && !bundleClaimed;

  const handleClaimBundle = () => {
    if (!canClaimBundle) return;
    dispatch(claimGameBundle(5));
    dispatch(
      pushNotification({
        title: '额外奖励已领取',
        message: '完成全部 5 款游戏，获得额外 +5 游戏币',
        tone: 'success',
      })
    );
  };

  const handleReset = () => {
    dispatch(resetProgress());
    dispatch(
      pushNotification({
        title: '已重置演示进度',
        message: '所有任务与金币已恢复初始状态',
        tone: 'info',
      })
    );
  };

  const showGroup = (id) => activeGroup === 'all' || activeGroup === id;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="rounded-3xl bg-neutral-950 text-white p-6 sm:p-8 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-xs text-neutral-400">任务中心</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            完成全部任务赢取游戏币
          </h1>
          <p className="text-sm text-neutral-400 mt-2">
            总进度 {summary.completedTasks} / {summary.totalTasks} · 当前游戏币{' '}
            <span className="text-white font-semibold tabular-nums">{coins}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="self-start sm:self-auto px-4 py-2 rounded-full border border-neutral-700 text-xs text-neutral-300 hover:text-white hover:border-neutral-500 cursor-pointer whitespace-nowrap"
        >
          重置演示进度
        </button>
      </div>

      {/* 分类筛选 Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6">
        {GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => dispatch(setTasksActiveGroup(g.id))}
            className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeGroup === g.id
                ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                : 'bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300/70 dark:hover:bg-neutral-700'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {/* 登录任务 */}
        {showGroup('login') && (
          <section className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5">
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="text-sm font-semibold">登录任务</h2>
              <span className="text-xs text-neutral-500 tabular-nums">{isAuthorized ? '1/1' : '0/1'}</span>
            </div>
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
              <TaskRow
                title="完成 adiclub 会员授权"
                subtitle="登录后同步活动进度与金币"
                reward="已解锁"
                done={isAuthorized}
                to="/auth"
              />
              <TaskRow
                title="参与今日红包雨"
                subtitle="返回地图顶部点击开启红包雨"
                reward="+5 币"
                done={rainClaimed}
                to="/"
              />
            </div>
          </section>
        )}

        {/* 游戏挑战 */}
        {showGroup('game') && (
          <section className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-sm font-semibold">游戏任务</h2>
                <p className="text-xs text-neutral-500 mt-0.5 tabular-nums">
                  {completedGames.length} / {GAMES.length} · 全部通关额外 +5 币
                </p>
              </div>
              <button
                type="button"
                disabled={!canClaimBundle}
                onClick={handleClaimBundle}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                  bundleClaimed
                    ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500'
                    : canClaimBundle
                    ? 'bg-[#166534] text-white cursor-pointer hover:opacity-90'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400 cursor-not-allowed'
                }`}
              >
                <Gift className="w-3.5 h-3.5" />
                {bundleClaimed ? '已领 +5 币' : '额外 +5 币'}
              </button>
            </div>
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {GAMES.map((game) => (
                <TaskRow
                  key={game.id}
                  title={game.title}
                  subtitle={game.subtitle}
                  reward={`+${game.rewardCoins} 币`}
                  done={completedGames.includes(game.id)}
                  to={`/games/${game.id}`}
                />
              ))}
            </div>
          </section>
        )}

        {/* 品牌空间 */}
        {showGroup('space') && (
          <section className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5">
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="text-sm font-semibold">品牌空间</h2>
              <span className="text-xs text-neutral-500 tabular-nums">
                {completedSpaces.length} / {BRAND_SPACES.length}
              </span>
            </div>
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {BRAND_SPACES.map((space) => (
                <TaskRow
                  key={space.id}
                  title={space.title}
                  subtitle={space.kicker}
                  reward={`+${space.rewardCoins} 币`}
                  done={completedSpaces.includes(space.id)}
                  to={space.route}
                />
              ))}
            </div>
          </section>
        )}

        {/* 社交与企微 */}
        {showGroup('social') && (
          <section className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5">
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="text-sm font-semibold">社交与专属顾问</h2>
              <span className="text-xs text-neutral-500">持续加码</span>
            </div>
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
              <TaskRow
                title="邀请好友一起玩"
                subtitle="每成功邀请 1 位好友得 +5 币（每日上限 5 位）"
                reward={`已邀 ${summary.inviteCount} 位`}
                done={false}
                to="/invite"
              />
              <TaskRow
                title="添加企微发现专属福利"
                subtitle="添加 adidas ORI HUB 企微顾问"
                reward="+3 币"
                done={wecomAdded}
                to="/wecom"
              />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function TaskRow({ title, subtitle, reward, done, to }) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between gap-4 py-3.5 hover:opacity-75 transition-opacity min-h-[56px]"
    >
      <div className="min-w-0">
        <p className="text-sm font-medium truncate">{title}</p>
        <p className="text-xs text-neutral-500 mt-0.5 truncate">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-xs font-medium text-neutral-500 tabular-nums">{reward}</span>
        {done ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#166534] dark:text-emerald-400">
            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
            已完成
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium">
            去完成
            <ArrowRight className="w-3 h-3" />
          </span>
        )}
      </div>
    </Link>
  );
}
