/**
 * @file MemoryGame.jsx
 * @description 游戏5：绿尾餐厅记忆考验（记住餐盘卡片序列，遮盖后选择 A/B/C）。
 */

import { useEffect, useState } from 'react';
import { MEMORY_ROUNDS } from '../../data/oriHubData.js';

export default function MemoryGame({ onScore, onFinish }) {
  const [started, setStarted] = useState(false);
  const [roundIdx, setRoundIdx] = useState(0);
  const [showing, setShowing] = useState(true);
  const [score, setScore] = useState(0);

  const current = MEMORY_ROUNDS[roundIdx];

  useEffect(() => {
    if (!started || !showing) return;
    const t = window.setTimeout(() => setShowing(false), 2200);
    return () => window.clearTimeout(t);
  }, [started, showing, roundIdx]);

  const handleStart = () => {
    setStarted(true);
    setRoundIdx(0);
    setShowing(true);
    setScore(0);
    onScore(0);
  };

  const handleAnswer = (id) => {
    if (!started || showing) return;
    const nextScore = id === current.answerId ? score + 20 : score;
    setScore(nextScore);
    onScore(nextScore);

    if (roundIdx + 1 >= MEMORY_ROUNDS.length) {
      onFinish(nextScore);
    } else {
      setRoundIdx((i) => i + 1);
      setShowing(true);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between text-xs text-neutral-500 mb-3 px-1">
        <span className="tabular-nums">第 {roundIdx + 1} / {MEMORY_ROUNDS.length} 轮</span>
        <span className="tabular-nums">得分 {score}</span>
      </div>

      <div className="flex-1 flex flex-col justify-center rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6">
        {!started ? (
          <div className="text-center py-8">
            <p className="text-xs text-neutral-500 tracking-widest mb-2">MEMORY TEST</p>
            <h3 className="text-xl font-bold mb-2">记住餐盘上的鞋款顺序</h3>
            <p className="text-sm text-neutral-500 max-w-xs mx-auto">
              每轮展示 2.2 秒后遮盖，从 A / B / C 三个选项中选出正确顺序。
            </p>
          </div>
        ) : showing ? (
          <div className="text-center">
            <p className="text-xs text-neutral-500 mb-4">{current.prompt}（2 秒后隐藏）</p>
            <div className="grid grid-cols-3 sm:grid-flow-col gap-3 max-w-md mx-auto">
              {current.sequence.map((item, idx) => (
                <div
                  key={idx}
                  className="py-6 px-3 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs text-neutral-500 text-center mb-4">请选择刚才展示的准确顺序</p>
            <div className="space-y-3">
              {current.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleAnswer(opt.id)}
                  className="w-full p-4 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-neutral-950 dark:hover:border-white hover:bg-neutral-50 dark:hover:bg-neutral-800 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span className="text-xs font-bold text-neutral-500 w-6 text-left">{opt.id}</span>
                  <span className="text-sm font-medium flex-1 text-left">
                    {opt.items.join('  →  ')}
                  </span>
                </button>
              ))}
            </div>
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
