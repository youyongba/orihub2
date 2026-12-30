/**
 * @file TennisGame.jsx
 * @description 游戏1：网球 Stan 公开赛（实时摆动目标球，在窗口内击球得分，达 60 分通关）。
 */

import { useEffect, useRef, useState } from 'react';

export default function TennisGame({ targetScore = 60, durationSec = 30, onScore, onFinish }) {
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(durationSec);
  const [score, setScore] = useState(0);
  const [ballX, setBallX] = useState(20);
  const [dir, setDir] = useState(1);
  const [feedback, setFeedback] = useState('点击“开始游戏”挥拍击球');
  const scoreRef = useRef(0);

  useEffect(() => {
    if (!started) return;
    const tick = window.setInterval(() => {
      setBallX((prev) => {
        let next = prev + dir * 4.6;
        if (next >= 92) {
          next = 92;
          setDir(-1);
        } else if (next <= 8) {
          next = 8;
          setDir(1);
        }
        return next;
      });
    }, 35);
    return () => window.clearInterval(tick);
  }, [started, dir]);

  useEffect(() => {
    if (!started) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setStarted(false);
          onFinish(scoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, onFinish]);

  const handleSwing = () => {
    if (!started) {
      setStarted(true);
      setScore(0);
      scoreRef.current = 0;
      setTimeLeft(durationSec);
      onScore(0);
      setFeedback('网球进入中央绿区时立即击球');
      return;
    }

    const distance = Math.abs(ballX - 50);
    let gained = 0;
    if (distance <= 14) {
      gained = 20;
      setFeedback('精准制胜球 +20');
    } else if (distance <= 28) {
      gained = 10;
      setFeedback('有效回球 +10');
    } else {
      gained = 0;
      setFeedback('偏出击球区，再试一次');
    }

    if (gained > 0) {
      const nextScore = scoreRef.current + gained;
      scoreRef.current = nextScore;
      setScore(nextScore);
      onScore(nextScore);
      if (nextScore >= targetScore) {
        setStarted(false);
        onFinish(nextScore);
      }
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between text-xs text-neutral-500 mb-3 px-1">
        <span className="tabular-nums">得分 {score} / {targetScore}</span>
        <span className="tabular-nums">剩余 {timeLeft}s</span>
      </div>

      {/* 极简网球场画布 */}
      <button
        type="button"
        onClick={handleSwing}
        className="relative flex-1 min-h-[300px] w-full rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-[#e6ebe8] dark:bg-neutral-900 overflow-hidden cursor-pointer select-none"
      >
        <div className="absolute inset-4 border-2 border-white dark:border-neutral-700 rounded-sm">
          <div className="absolute inset-x-0 top-1/2 h-px bg-white dark:bg-neutral-700" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-white dark:bg-neutral-700" />
          <div className="absolute inset-x-0 top-1/4 h-px bg-white/70 dark:bg-neutral-700/70" />
          <div className="absolute inset-x-0 bottom-1/4 h-px bg-white/70 dark:bg-neutral-700/70" />
        </div>

        {/* 最佳击球窗口 */}
        <div className="absolute top-1/2 -translate-y-1/2 left-[36%] right-[36%] h-24 rounded-xl border-2 border-dashed border-[#166534] bg-[#166534]/10 flex items-center justify-center">
          <span className="text-[11px] font-semibold text-[#166534] dark:text-emerald-400">
            最佳击球区
          </span>
        </div>

        {/* 动态网球 */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-neutral-950 dark:bg-white shadow-lg flex items-center justify-center transition-[left] duration-75"
          style={{ left: `${ballX}%` }}
        >
          <span className="w-6 h-6 rounded-full border-2 border-[#a3e635]" />
        </div>

        <p className="absolute bottom-5 inset-x-4 text-center text-xs font-medium text-neutral-700 dark:text-neutral-200">
          {feedback}
        </p>
      </button>

      <button
        type="button"
        onClick={handleSwing}
        className="w-full h-12 mt-4 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold active:scale-[0.99] transition-transform cursor-pointer"
      >
        {started ? '挥拍击球' : '开始游戏 →'}
      </button>
    </div>
  );
}
