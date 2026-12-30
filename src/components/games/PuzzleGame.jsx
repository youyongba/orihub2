/**
 * @file PuzzleGame.jsx
 * @description 游戏3：街头艺术节拼图（3×3 点击交换复原拼图）。
 */

import { useState } from 'react';
import { ASSETS } from '../../data/oriHubData.js';

const INITIAL_SHUFFLED = [0, 3, 2, 1, 4, 5, 6, 7, 8];

export default function PuzzleGame({ onScore, onFinish }) {
  const [tiles, setTiles] = useState(INITIAL_SHUFFLED);
  const [selected, setSelected] = useState(null);
  const [moves, setMoves] = useState(0);
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setStarted(true);
    setMoves(0);
    setSelected(null);
    setTiles([2, 0, 5, 1, 4, 3, 6, 8, 7]);
    onScore(0);
  };

  const handleTap = (idx) => {
    if (!started) return;
    if (selected === null) {
      setSelected(idx);
      return;
    }
    if (selected === idx) {
      setSelected(null);
      return;
    }

    const next = [...tiles];
    [next[selected], next[idx]] = [next[idx], next[selected]];
    setTiles(next);
    setSelected(null);
    const nextMoves = moves + 1;
    setMoves(nextMoves);

    const correctCount = next.filter((val, i) => val === i).length;
    const score = Math.round((correctCount / 9) * 100);
    onScore(score);

    if (correctCount === 9) {
      onFinish(Math.max(90, 120 - nextMoves * 2));
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between text-xs text-neutral-500 mb-3 px-1">
        <span className="tabular-nums">步数 {moves}</span>
        <span>{started ? '依次点击两块交换位置' : '还原 1–9 顺序即可通关'}</span>
      </div>

      <div className="flex-1 flex items-center justify-center py-2">
        <div className="grid grid-cols-3 gap-1.5 w-full max-w-[320px] aspect-square bg-neutral-200 dark:bg-neutral-800 p-1.5 rounded-2xl">
          {tiles.map((val, idx) => {
            const col = val % 3;
            const row = Math.floor(val / 3);
            const isSelected = selected === idx;
            const isRight = val === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleTap(idx)}
                className={`relative rounded-xl overflow-hidden transition-transform cursor-pointer border-2 ${
                  isSelected
                    ? 'border-[#166534] scale-[0.95] z-10'
                    : isRight && started
                    ? 'border-neutral-900 dark:border-white'
                    : 'border-transparent'
                }`}
                style={{
                  backgroundImage: `url(${ASSETS.exhibitionPoster})`,
                  backgroundSize: '300% 300%',
                  backgroundPosition: `${col * 50}% ${row * 50}%`,
                }}
              >
                <span className="absolute top-1.5 left-1.5 text-[10px] font-bold bg-black/70 text-white px-1.5 py-0.5 rounded tabular-nums">
                  {val + 1}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={handleStart}
        className="w-full h-12 mt-4 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
      >
        {started ? '重新打乱拼图' : '开始游戏 →'}
      </button>
    </div>
  );
}
