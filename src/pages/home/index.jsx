/**
 * @file pages/home/index.jsx
 * @description ② 地图链路 — HUB 地图总入口（点位弹窗 + 红包雨规则/入口/领取成功三态弹窗 + 快捷任务面板）。
 */

import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowRight,
  Check,
  Gift,
  Layers,
  ListChecks,
  MapPin,
  MessageSquarePlus,
  Users,
} from 'lucide-react';
import {
  setActivePoi,
  setFocusPoi,
  setLastRainReward,
  setRainModal,
} from '../../actions/home/index.js';
import { claimCoinRain, pushNotification } from '../../actions/app.js';
import {
  BRAND_SPACES,
  COIN_RAIN_RULES,
  GAMES,
  MAP_DECOR_POIS,
} from '../../data/oriHubData.js';
import {
  selectCoinRainClaimedToday,
  selectCoins,
  selectCompletedGames,
  selectCompletedSpaces,
  selectProgressSummary,
} from '../../selectors.js';
import SheetModal from '../../components/common/SheetModal.jsx';
import SafeImage from '../../components/common/SafeImage.jsx';

export default function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const coins = useSelector(selectCoins);
  const completedGames = useSelector(selectCompletedGames);
  const completedSpaces = useSelector(selectCompletedSpaces);
  const rainClaimed = useSelector(selectCoinRainClaimedToday);
  const summary = useSelector(selectProgressSummary);
  const { activePoi, rainModal, focusPoiId, lastRainReward } = useSelector((state) => state.home);

  const handleOpenGamePoi = (game) => {
    dispatch(setFocusPoi(game.id));
    dispatch(setActivePoi({ kind: 'game', ...game }));
  };

  const handleOpenSpacePoi = (space) => {
    dispatch(setFocusPoi(space.id));
    dispatch(setActivePoi({ kind: 'space', ...space }));
  };

  const handleClaimRain = () => {
    if (rainClaimed) {
      dispatch(setRainModal('rules'));
      return;
    }
    const reward = 5;
    dispatch(setLastRainReward(reward));
    dispatch(claimCoinRain(reward));
    dispatch(setRainModal('success'));
    dispatch(
      pushNotification({
        title: '红包雨领取成功',
        message: `获得 +${reward} 游戏币`,
        tone: 'success',
      })
    );
  };

  const focusedCoords = (() => {
    if (!focusPoiId) return null;
    const g = GAMES.find((item) => item.id === focusPoiId);
    if (g) return { x: g.mapX, y: g.mapY };
    const s = BRAND_SPACES.find((item) => item.id === focusPoiId);
    if (s) return { x: s.mapX, y: s.mapY };
    return null;
  })();

  const mapTransform = focusedCoords
    ? `scale(1.08) translate(${(50 - focusedCoords.x) * 0.14}%, ${(50 - focusedCoords.y) * 0.14}%)`
    : 'scale(1) translate(0%, 0%)';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
            ORI HUB 互动地图
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            探索 5 款全屏小游戏与 6 大品牌空间 · 已完成 {summary.completedTasks}/{summary.totalTasks} 项任务
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-medium shrink-0">
          <button
            type="button"
            onClick={() => dispatch(setRainModal('rules'))}
            className="px-3.5 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            红包雨规则
          </button>
          <button
            type="button"
            onClick={() => dispatch(setRainModal('entry'))}
            className="px-4 py-2 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 hover:opacity-90 transition-opacity whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5" />
            {rainClaimed ? '今日已领红包雨' : '开启红包雨'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 左侧主地图画布 */}
        <section
          aria-label="ORI HUB 互动地图"
          className="lg:col-span-8 relative rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-[#ededeb] dark:bg-neutral-900 overflow-hidden aspect-[4/4.3] sm:aspect-[16/11]"
        >
          <div
            className="absolute inset-0 transition-transform duration-500 ease-out"
            style={{ transform: mapTransform }}
          >
            {/* 建筑街区矢量底图 */}
            <svg
              viewBox="0 0 1000 700"
              className="w-full h-full object-cover"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <rect width="1000" height="700" fill="currentColor" className="text-[#ededeb] dark:text-neutral-900" />
              {/* 道路网格 */}
              <path
                d="M-40 160 L1040 120 M-40 310 L1040 280 M-40 460 L1040 500 M-40 600 L1040 620 M160 -20 L210 720 M420 -20 L400 720 M660 -20 L710 720 M860 -20 L840 720"
                stroke="currentColor"
                strokeWidth="22"
                className="text-white dark:text-neutral-800"
              />
              {/* 建筑体块 */}
              <rect x="65" y="45" width="110" height="82" rx="10" className="fill-neutral-300/70 dark:fill-neutral-800" />
              <rect x="240" y="65" width="130" height="68" rx="10" className="fill-neutral-300/60 dark:fill-neutral-800/80" />
              <rect x="460" y="40" width="150" height="72" rx="10" className="fill-neutral-300/70 dark:fill-neutral-800" />
              <rect x="740" y="42" width="90" height="68" rx="10" className="fill-neutral-300/60 dark:fill-neutral-800/80" />

              <rect x="52" y="185" width="100" height="90" rx="12" className="fill-neutral-300/65 dark:fill-neutral-800/90" />
              <rect x="245" y="180" width="128" height="92" rx="12" className="fill-neutral-200 dark:fill-neutral-800/60" />
              <rect x="455" y="185" width="170" height="82" rx="12" className="fill-neutral-300/55 dark:fill-neutral-800/75" />
              <rect x="735" y="175" width="105" height="95" rx="12" className="fill-neutral-300/70 dark:fill-neutral-800" />

              <rect x="82" y="340" width="106" height="95" rx="12" className="fill-neutral-300/55 dark:fill-neutral-800/70" />
              <rect x="248" y="330" width="126" height="104" rx="12" className="fill-white dark:fill-neutral-800" stroke="#166534" strokeWidth="1.5" strokeDasharray="6 6" />
              <rect x="458" y="325" width="160" height="110" rx="12" className="fill-neutral-300/60 dark:fill-neutral-800/85" />
              <rect x="720" y="332" width="130" height="100" rx="12" className="fill-neutral-300/70 dark:fill-neutral-800" />

              <rect x="110" y="505" width="150" height="72" rx="12" className="fill-neutral-300/65 dark:fill-neutral-800/80" />
              <rect x="315" y="510" width="190" height="68" rx="12" className="fill-neutral-300/55 dark:fill-neutral-800/70" />
              <rect x="570" y="512" width="210" height="74" rx="12" className="fill-neutral-300/70 dark:fill-neutral-800" />
            </svg>

            {/* 5 个游戏点位 */}
            {GAMES.map((game) => {
              const done = completedGames.includes(game.id);
              const isFocused = focusPoiId === game.id;
              return (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => handleOpenGamePoi(game)}
                  style={{ left: `${game.mapX}%`, top: `${game.mapY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap min-h-[36px] ${
                    isFocused
                      ? 'bg-[#166534] text-white scale-110 z-20'
                      : done
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 z-10'
                      : 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 hover:scale-105 z-10'
                  }`}
                >
                  {done ? <Check className="w-3 h-3" strokeWidth={3} /> : <MapPin className="w-3 h-3" />}
                  <span>{game.mapLabel}</span>
                </button>
              );
            })}

            {/* 6 个品牌空间点位 */}
            {BRAND_SPACES.map((space) => {
              const done = completedSpaces.includes(space.id);
              const isFocused = focusPoiId === space.id;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => handleOpenSpacePoi(space)}
                  style={{ left: `${space.mapX}%`, top: `${space.mapY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-medium border shadow-sm transition-all cursor-pointer whitespace-nowrap min-h-[34px] ${
                    isFocused
                      ? 'bg-[#166534] text-white border-[#166534] scale-105 z-20'
                      : 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-white z-10'
                  }`}
                >
                  {done && <Check className="w-3 h-3 text-[#166534] dark:text-emerald-400" strokeWidth={3} />}
                  <span>{space.shortTitle}</span>
                </button>
              );
            })}

            {/* 装饰/快捷活动点位 */}
            {MAP_DECOR_POIS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.type === 'rain' ? dispatch(setRainModal('entry')) : navigate(item.target)
                }
                style={{ left: `${item.mapX}%`, top: `${item.mapY}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded-lg bg-white/90 dark:bg-neutral-950/90 text-[10px] font-medium text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 hover:text-neutral-950 dark:hover:text-white cursor-pointer whitespace-nowrap"
              >
                {item.type === 'rain' ? '红包雨' : item.label}
              </button>
            ))}
          </div>

          {focusPoiId && (
            <button
              type="button"
              onClick={() => dispatch(setFocusPoi(null))}
              className="absolute top-3 left-3 z-20 px-3 py-1.5 rounded-full bg-white/95 dark:bg-neutral-950/95 border border-neutral-200 dark:border-neutral-700 text-xs font-medium hover:bg-neutral-100 cursor-pointer"
            >
              重置视角
            </button>
          )}

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
            <span className="pointer-events-auto text-[11px] font-medium bg-white/90 dark:bg-neutral-950/90 px-3 py-1.5 rounded-full text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800">
              黑色为游戏点位 · 白色为品牌空间
            </span>
            <Link
              to="/scene-select"
              className="pointer-events-auto text-[11px] font-medium bg-white/90 dark:bg-neutral-950/90 px-3 py-1.5 rounded-full text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800 hover:bg-white cursor-pointer"
            >
              切换场景
            </Link>
          </div>
        </section>

        {/* 右侧信息与快捷链路面板 */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="text-sm font-semibold">活动进度总览</h2>
              <span className="text-xs text-neutral-500 tabular-nums">
                游戏币 {coins}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 pb-4 mb-4 border-b border-neutral-100 dark:border-neutral-800">
              <div>
                <p className="text-xs text-neutral-500">游戏挑战</p>
                <p className="text-2xl font-bold tabular-nums mt-0.5">
                  {summary.gamesDone}/{summary.gamesTotal}
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">品牌空间</p>
                <p className="text-2xl font-bold tabular-nums mt-0.5">
                  {summary.spacesDone}/{summary.spacesTotal}
                </p>
              </div>
            </div>

            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
              <Link
                to="/tasks"
                className="flex items-center justify-between py-3 text-sm hover:opacity-75 transition-opacity"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <ListChecks className="w-4 h-4 text-neutral-500" />
                  任务中心
                </span>
                <span className="text-xs text-neutral-500 inline-flex items-center gap-1 tabular-nums">
                  {summary.completedTasks}/{summary.totalTasks}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link
                to="/invite"
                className="flex items-center justify-between py-3 text-sm hover:opacity-75 transition-opacity"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <Users className="w-4 h-4 text-neutral-500" />
                  好友邀请
                </span>
                <span className="text-xs text-neutral-500 inline-flex items-center gap-1 tabular-nums">
                  已邀 {summary.inviteCount} 位
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link
                to="/wecom"
                className="flex items-center justify-between py-3 text-sm hover:opacity-75 transition-opacity"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <MessageSquarePlus className="w-4 h-4 text-neutral-500" />
                  添加企微领币
                </span>
                <span className="text-xs text-neutral-500 inline-flex items-center gap-1">
                  {summary.wecomAdded ? '已添加' : '+3 币'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link
                to="/spaces"
                className="flex items-center justify-between py-3 text-sm hover:opacity-75 transition-opacity"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <Layers className="w-4 h-4 text-neutral-500" />
                  浏览品牌空间
                </span>
                <span className="text-xs text-neutral-500 inline-flex items-center gap-1">
                  6 个展区
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5">
            <h2 className="text-sm font-semibold mb-3">快速进入游戏</h2>
            <div className="space-y-1.5">
              {GAMES.map((game) => {
                const done = completedGames.includes(game.id);
                return (
                  <Link
                    key={game.id}
                    to={`/games/${game.id}`}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{game.title}</p>
                      <p className="text-xs text-neutral-500 truncate">{game.subtitle}</p>
                    </div>
                    <span className="text-xs font-medium text-neutral-500 tabular-nums shrink-0 ml-3">
                      {done ? '已通关' : `+${game.rewardCoins} 币`}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {/* 点位弹窗（游戏 / 品牌空间） */}
      <SheetModal
        open={Boolean(activePoi)}
        onClose={() => dispatch(setActivePoi(null))}
        title={activePoi?.title}
        subtitle={activePoi?.kind === 'game' ? activePoi?.subtitle : activePoi?.kicker}
      >
        {activePoi && (
          <div>
            <SafeImage
              src={activePoi.image}
              alt={activePoi.title}
              className="w-full h-44 rounded-xl mb-4"
            />
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-5">
              {activePoi.desc}
            </p>
            <div className="flex items-center justify-between text-xs text-neutral-500 mb-5 pb-4 border-b border-neutral-100 dark:border-neutral-800">
              <span>{activePoi.kind === 'game' ? '当日首次通关奖励' : '首次浏览空间奖励'}</span>
              <span className="font-semibold text-neutral-900 dark:text-white tabular-nums">
                +{activePoi.rewardCoins} 游戏币
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                const target =
                  activePoi.kind === 'game' ? `/games/${activePoi.id}` : activePoi.route;
                dispatch(setActivePoi(null));
                navigate(target);
              }}
              className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
            >
              {activePoi.kind === 'game' ? '立即开始挑战' : '前往品牌空间'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </SheetModal>

      {/* 红包雨规则弹窗 */}
      <SheetModal
        open={rainModal === 'rules'}
        onClose={() => dispatch(setRainModal(null))}
        title="红包雨活动规则"
      >
        <ul className="space-y-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
          {COIN_RAIN_RULES.map((rule, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span className="text-neutral-400 tabular-nums shrink-0">{idx + 1}.</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => dispatch(setRainModal('entry'))}
          className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
        >
          我知道了 · 参与红包雨
        </button>
      </SheetModal>

      {/* 红包雨入口弹窗 */}
      <SheetModal
        open={rainModal === 'entry'}
        onClose={() => dispatch(setRainModal(null))}
        title="adidas STAN SMITH"
        subtitle="限时游戏币雨活动"
      >
        <div className="text-center py-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-4">
            <Gift className="w-7 h-7 text-neutral-900 dark:text-white" />
          </div>
          <p className="text-lg font-semibold">
            {rainClaimed ? '今日红包雨已领取' : '今日红包雨已就绪'}
          </p>
          <p className="text-xs text-neutral-500 mt-2 max-w-xs mx-auto leading-relaxed">
            {rainClaimed
              ? '你今日已完成参与，明日 10:00 将重新开启新一轮奖励。'
              : '点击下方按钮开启今日红包雨，立即获取游戏币奖励。'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleClaimRain}
          className="w-full h-12 mt-4 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
        >
          {rainClaimed ? '查看活动规则' : '开启今日红包雨'}
        </button>
      </SheetModal>

      {/* 红包雨领取成功弹窗 */}
      <SheetModal
        open={rainModal === 'success'}
        onClose={() => dispatch(setRainModal(null))}
        showClose={false}
      >
        <div className="text-center py-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#166534] text-white flex items-center justify-center mb-4">
            <Check className="w-7 h-7" strokeWidth={2.5} />
          </div>
          <h3 className="text-lg font-semibold">恭喜获得游戏币</h3>
          <p className="text-4xl font-bold tabular-nums mt-3">+{lastRainReward}</p>
          <p className="text-xs text-neutral-500 mt-2">已自动计入右上角账户余额</p>
          <button
            type="button"
            onClick={() => dispatch(setRainModal(null))}
            className="w-full h-12 mt-6 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
          >
            收下并继续
          </button>
        </div>
      </SheetModal>
    </div>
  );
}
