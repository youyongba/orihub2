/**
 * @file LookMatchGame.jsx
 * @description 游戏4：绿尾秀场 LOOK 挑战（根据主题挑选最匹配的穿搭组合）。
 */

import { useState } from 'react';
import { LOOK_ROUNDS } from '../../data/oriHubData.js';

export default function LookMatchGame({ onScore, onFinish }) {
  const [started, setStarted] = useState(false);
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [tip, setTip] = useState('');

  const current = LOOK_ROUNDS[roundIdx];

  const handleStart = () => {
    setStarted(true);
    setRoundIdx(0);
    setScore(0);
    setTip('');
    onScore(0);
  };

  const handlePick = (optionId) => {
    if (!started) return;
    const isCorrect = optionId === current.answerId;
    const nextScore = isCorrect ? score + 20 : score;
    setScore(nextScore);
    onScore(nextScore);
    setTip(isCorrect ? '搭配契合 +20 分' : '风格略偏，继续下一轮');

    window.setTimeout(() => {
      if (roundIdx + 1 >= LOOK_ROUNDS.length) {
        onFinish(nextScore);
      } else {
        setRoundIdx((i) => i + 1);
        setTip('');
      }
    }, 420);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between text-xs text-neutral-500 mb-3 px-1">
        <span className="tabular-nums">第 {roundIdx + 1} / {LOOK_ROUNDS.length} 轮</span>
        <span className="tabular-nums">得分 {score}</span>
      </div>

      <div className="flex-1 flex flex-col justify-center rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6">
        {!started ? (
          <div className="text-center py-8">
            <p className="text-xs text-neutral-500 tracking-widest mb-2">LOOK CHALLENGE</p>
            <h3 className="text-xl font-bold mb-2">选择最契合秀场主题的搭配</h3>
            <p className="text-sm text-neutral-500 max-w-xs mx-auto">
              共 5 轮挑战，答对 3 轮（60 分）即可通关领取游戏币。
            </p>
          </div>
        ) : (
          <div>
            <p className="text-xs text-neutral-500 mb-1">本轮主题</p>
            <h3 className="text-xl font-bold tracking-tight">{current.theme}</h3>
            <p className="text-xs text-neutral-500 mt-1 mb-5">{current.hint}</p>

            <div className="space-y-3">
              {current.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePick(opt.id)}
                  className="w-full text-left p-4 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-neutral-950 dark:hover:border-white hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-medium">{opt.title}</p>
                    <p className="text-xs text-neutral-500 mt-0.5">{opt.tag}</p>
                  </div>
                  <span className="text-xs font-semibold text-neutral-400 uppercase">{opt.id}</span>
                </button>
              ))}
            </div>

            {tip && <p className="text-xs font-medium text-[#166534] dark:text-emerald-400 mt-4">{tip}</p>}
          </div>
        )}
      </div>

      {!started && (
        <button
          type="button"
          onClick={handleStart}
          className="w-full h-12 mt-4 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
        >
          开始游戏 →
        </button>
      )}
    </div>
  );
}
