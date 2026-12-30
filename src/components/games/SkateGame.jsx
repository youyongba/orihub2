/**
 * @file SkateGame.jsx
 * @description 游戏2：滑板公园重力滑板（三车道避障与拾取金币，支持点击和键盘左右键）。
 */

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function SkateGame({ targetScore = 60, durationSec = 30, onScore, onFinish }) {
  const [started, setStarted] = useState(false);
  const [lane, setLane] = useState(1);
  const [timeLeft, setTimeLeft] = useState(durationSec);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [items, setItems] = useState([]);
  const laneRef = useRef(1);
  const scoreRef = useRef(0);
  const livesRef = useRef(3);

  useEffect(() => {
    laneRef.current = lane;
  }, [lane]);

  useEffect(() => {
    if (!started) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') setLane((l) => Math.max(0, l - 1));
      if (e.key === 'ArrowRight') setLane((l) => Math.min(2, l + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const spawner = window.setInterval(() => {
      const targetLane = Math.floor(Math.random() * 3);
      const isCoin = Math.random() > 0.38;
      setItems((prev) => [
        ...prev,
        { id: `${Date.now()}-${Math.random()}`, lane: targetLane, y: 0, kind: isCoin ? 'coin' : 'cone' },
      ]);
    }, 680);

    const mover = window.setInterval(() => {
      setItems((prev) => {
        const next = [];
        for (const item of prev) {
          const newY = item.y + 8;
          if (newY >= 80 && newY <= 92 && item.lane === laneRef.current) {
            if (item.kind === 'coin') {
              scoreRef.current += 15;
              setScore(scoreRef.current);
              onScore(scoreRef.current);
              if (scoreRef.current >= targetScore) {
                setStarted(false);
                onFinish(scoreRef.current);
                return [];
              }
            } else {
              livesRef.current -= 1;
              setLives(livesRef.current);
              if (livesRef.current <= 0) {
                setStarted(false);
                onFinish(scoreRef.current);
                return [];
              }
            }
            continue;
          }
          if (newY < 100) next.push({ ...item, y: newY });
        }
        return next;
      });
    }, 100);

    const clock = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setStarted(false);
          onFinish(scoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(spawner);
      window.clearInterval(mover);
      window.clearInterval(clock);
    };
  }, [started, targetScore, onScore, onFinish]);

  const startGame = () => {
    setStarted(true);
    setLane(1);
    setScore(0);
    setLives(3);
    setTimeLeft(durationSec);
    setItems([]);
    scoreRef.current = 0;
    livesRef.current = 3;
    onScore(0);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between text-xs text-neutral-500 mb-3 px-1">
        <span className="tabular-nums">得分 {score} / {targetScore}</span>
        <span className="tabular-nums">生命 {lives} · 剩余 {timeLeft}s</span>
      </div>

      <div className="relative flex-1 min-h-[300px] w-full rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 overflow-hidden grid grid-cols-3">
        {[0, 1, 2].map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => started && setLane(l)}
            aria-label={`切换到第 ${l + 1} 车道`}
            className={`relative h-full border-r last:border-r-0 border-dashed border-neutral-300 dark:border-neutral-700 cursor-pointer ${
              lane === l ? 'bg-white/60 dark:bg-neutral-800/40' : ''
            }`}
          />
        ))}

        {/* 掉落物品 */}
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              left: `${item.lane * 33.333 + 16.666}%`,
              top: `${item.y}%`,
            }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center font-bold text-[10px] ${
              item.kind === 'coin'
                ? 'w-8 h-8 rounded-full bg-[#166534] text-white'
                : 'w-8 h-8 rounded-md bg-neutral-950 dark:bg-neutral-300 text-white dark:text-neutral-950'
            }`}
          >
            {item.kind === 'coin' ? '+15' : '×'}
          </div>
        ))}

        {/* 滑板玩家 */}
        <div
          style={{ left: `${lane * 33.333 + 16.666}%` }}
          className="absolute bottom-6 -translate-x-1/2 w-12 h-5 rounded-full bg-neutral-950 dark:bg-white transition-[left] duration-150 pointer-events-none shadow-md flex items-center justify-center"
        >
          <span className="w-6 h-1 rounded-full bg-[#166534]" />
        </div>
      </div>

      {started ? (
        <div className="grid grid-cols-2 gap-3 mt-4">
          <button
            type="button"
            onClick={() => setLane((l) => Math.max(0, l - 1))}
            className="h-12 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center gap-1 text-sm font-medium cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            左移
          </button>
          <button
            type="button"
            onClick={() => setLane((l) => Math.min(2, l + 1))}
            className="h-12 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center gap-1 text-sm font-medium cursor-pointer"
          >
            右移
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={startGame}
          className="w-full h-12 mt-4 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
        >
          开始游戏 →
        </button>
      )}
    </div>
  );
}
