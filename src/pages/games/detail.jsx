/**
 * @file pages/games/detail.jsx
 * @description ③ 游戏互动详情页 — 游戏加载玩法演示 + 规则弹窗 + 全屏游戏 + 通关弹窗三态（当日首次通关 / 未通过 / 当日再次通关）。
 */

import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { AlertCircle, Check, ChevronLeft } from 'lucide-react';
import {
  resetGameDetail,
  setGamePhase,
  setGameResult,
  setGameRulesOpen,
  setGameScore,
} from '../../actions/games/detail.js';
import { completeGame, pushNotification } from '../../actions/app.js';
import { GAMES } from '../../data/oriHubData.js';
import { selectCompletedGames } from '../../selectors.js';
import SheetModal from '../../components/common/SheetModal.jsx';
import TennisGame from '../../components/games/TennisGame.jsx';
import SkateGame from '../../components/games/SkateGame.jsx';
import PuzzleGame from '../../components/games/PuzzleGame.jsx';
import LookMatchGame from '../../components/games/LookMatchGame.jsx';
import MemoryGame from '../../components/games/MemoryGame.jsx';

export default function GameDetailPage() {
  const { gameId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const completedGames = useSelector(selectCompletedGames);
  const { phase, rulesOpen, score, outcome, rewardCoins } = useSelector(
    (state) => state.gameDetail
  );
  const [loadPct, setLoadPct] = useState(20);

  const game = GAMES.find((item) => item.id === gameId) || GAMES[0];
  const nextGame = GAMES[(GAMES.findIndex((item) => item.id === game.id) + 1) % GAMES.length];
  const alreadyCompleted = completedGames.includes(game.id);

  // 初始化与玩法演示加载页
  useEffect(() => {
    dispatch(resetGameDetail());
    setLoadPct(25);
    let pct = 25;
    const t = window.setInterval(() => {
      pct = Math.min(100, pct + 25);
      setLoadPct(pct);
      if (pct >= 100) {
        window.clearInterval(t);
        window.setTimeout(() => dispatch(setGamePhase('playing')), 220);
      }
    }, 240);
    return () => window.clearInterval(t);
  }, [game.id, dispatch]);

  const handleScore = useCallback(
    (nextScore) => {
      dispatch(setGameScore(nextScore));
    },
    [dispatch]
  );

  const handleFinish = useCallback(
    (finalScore) => {
      const passed = finalScore >= game.targetScore;
      if (!passed) {
        dispatch(setGameResult({ outcome: 'failed', score: finalScore, rewardCoins: 0 }));
        return;
      }

      if (alreadyCompleted) {
        dispatch(setGameResult({ outcome: 'repeat_clear', score: finalScore, rewardCoins: 0 }));
      } else {
        dispatch(completeGame({ gameId: game.id, reward: game.rewardCoins }));
        dispatch(
          setGameResult({
            outcome: 'first_clear',
            score: finalScore,
            rewardCoins: game.rewardCoins,
          })
        );
        dispatch(
          pushNotification({
            title: '当日首次通关',
            message: `${game.shortTitle} 完成，获得 +${game.rewardCoins} 游戏币`,
            tone: 'success',
          })
        );
      }
    },
    [alreadyCompleted, dispatch, game]
  );

  const renderPlayfield = () => {
    switch (game.id) {
      case 'tennis':
        return (
          <TennisGame
            targetScore={game.targetScore}
            durationSec={game.durationSec}
            onScore={handleScore}
            onFinish={handleFinish}
          />
        );
      case 'skate':
        return (
          <SkateGame
            targetScore={game.targetScore}
            durationSec={game.durationSec}
            onScore={handleScore}
            onFinish={handleFinish}
          />
        );
      case 'art-puzzle':
        return <PuzzleGame onScore={handleScore} onFinish={handleFinish} />;
      case 'look-match':
        return <LookMatchGame onScore={handleScore} onFinish={handleFinish} />;
      case 'memory':
      default:
        return <MemoryGame onScore={handleScore} onFinish={handleFinish} />;
    }
  };

  if (phase === 'loading') {
    return (
      <div className="min-h-screen flex flex-col bg-neutral-950 text-white">
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
          <p className="text-xs tracking-[0.2em] text-neutral-400">adidas STAN SMITH</p>
          <h1 className="text-3xl font-bold tracking-tight mt-2">ONE STAN FITS ALL</h1>
          <p className="text-sm text-neutral-400 mt-2">{game.title}</p>
        </div>

        <div className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 rounded-t-3xl px-6 py-8 max-w-2xl w-full mx-auto">
          <p className="text-xs font-medium text-neutral-500 text-center mb-5">玩法演示</p>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {game.steps.map((step) => (
              <div key={step.num} className="text-center p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800">
                <p className="text-xs font-bold text-[#166534] dark:text-emerald-400 mb-1 tabular-nums">
                  {step.num}
                </p>
                <p className="text-xs font-semibold">{step.title}</p>
                <p className="text-[11px] text-neutral-500 mt-1 leading-snug">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
            <span>资源加载中</span>
            <span className="tabular-nums">{loadPct}%</span>
          </div>
          <div className="h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-neutral-950 dark:bg-white transition-all duration-200"
              style={{ width: `${loadPct}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950">
      <header className="h-14 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4 sm:px-6 flex items-center justify-between gap-4">
        <Link
          to="/games"
          className="inline-flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white min-h-[44px] whitespace-nowrap"
        >
          <ChevronLeft className="w-4 h-4" />
          退出
        </Link>
        <div className="text-center min-w-0">
          <p className="text-sm font-semibold truncate">{game.shortTitle}</p>
          <p className="text-[11px] text-neutral-500 tabular-nums">当前得分 {score}</p>
        </div>
        <button
          type="button"
          onClick={() => dispatch(setGameRulesOpen(true))}
          className="px-3 py-1.5 text-xs font-medium rounded-full border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer whitespace-nowrap"
        >
          规则
        </button>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col">
        {renderPlayfield()}

        <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
          <span>目标分 {game.targetScore}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleFinish(game.targetScore)}
              className="hover:text-neutral-900 dark:hover:text-white hover:underline cursor-pointer"
            >
              预览通关弹窗
            </button>
            <button
              type="button"
              onClick={() => handleFinish(10)}
              className="hover:text-neutral-900 dark:hover:text-white hover:underline cursor-pointer"
            >
              预览未通过
            </button>
          </div>
        </div>
      </main>

      {/* 游戏规则弹窗 */}
      <SheetModal
        open={rulesOpen}
        onClose={() => dispatch(setGameRulesOpen(false))}
        title="活动规则"
        subtitle={game.title}
      >
        <ul className="space-y-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
          {game.rules.map((r, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="text-neutral-400 tabular-nums">{i + 1}.</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => dispatch(setGameRulesOpen(false))}
          className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
        >
          我知道了 · 返回游戏
        </button>
      </SheetModal>

      {/* 通关结果三态弹窗：当日首次通关 / 未通过 / 当日再次通关 */}
      <SheetModal
        open={phase === 'result'}
        onClose={() => dispatch(setGamePhase('playing'))}
        showClose={false}
      >
        <div className="text-center py-4">
          {outcome === 'failed' ? (
            <>
              <div className="w-14 h-14 mx-auto rounded-full bg-neutral-900 text-white dark:bg-neutral-200 dark:text-neutral-950 flex items-center justify-center mb-4">
                <AlertCircle className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-semibold">未通过</h2>
              <p className="text-xs text-neutral-500 mt-2">
                本局得分 {score}，距离目标分 {game.targetScore} 还差一点点
              </p>
              <button
                type="button"
                onClick={() => {
                  dispatch(setGameScore(0));
                  dispatch(setGamePhase('playing'));
                }}
                className="w-full h-12 mt-6 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
              >
                再试一次
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="w-full mt-3 py-2.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              >
                返回地图
              </button>
            </>
          ) : outcome === 'first_clear' ? (
            <>
              <div className="w-14 h-14 mx-auto rounded-full bg-[#166534] text-white flex items-center justify-center mb-4">
                <Check className="w-7 h-7" strokeWidth={2.5} />
              </div>
              <h2 className="text-xl font-semibold">当日首次通关</h2>
              <p className="text-xs text-neutral-500 mt-1.5">恭喜完成 {game.shortTitle}</p>
              <p className="text-4xl font-bold tabular-nums mt-4">+{rewardCoins}</p>
              <p className="text-xs text-neutral-500 mt-1">游戏币已发放至账户</p>
              <button
                type="button"
                onClick={() => navigate('/tasks')}
                className="w-full h-12 mt-6 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
              >
                查看奖励进度
              </button>
              <div className="mt-3 flex items-center justify-center gap-6 text-xs text-neutral-500">
                <button
                  type="button"
                  onClick={() => navigate(`/games/${nextGame.id}`)}
                  className="hover:underline cursor-pointer"
                >
                  下一关：{nextGame.shortTitle}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="hover:underline cursor-pointer"
                >
                  返回地图
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="w-14 h-14 mx-auto rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center mb-4">
                <Check className="w-7 h-7" strokeWidth={2.5} />
              </div>
              <h2 className="text-xl font-semibold">当日再次通关</h2>
              <p className="text-xs text-neutral-500 mt-2">
                今日已领取过首次通关奖励，本次挑战不重复发放游戏币
              </p>
              <button
                type="button"
                onClick={() => navigate('/tasks')}
                className="w-full h-12 mt-6 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
              >
                查看奖励进度
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="w-full mt-3 py-2.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              >
                返回地图
              </button>
            </>
          )}
        </div>
      </SheetModal>
    </div>
  );
}
