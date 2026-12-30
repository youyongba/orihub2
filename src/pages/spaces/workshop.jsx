/**
 * @file pages/spaces/workshop.jsx
 * @description ④ 品牌空间·创享工坊（MADE FOR YOU 实时 T 恤涂鸦贴纸替换）。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { setWorkshopDoodle } from '../../actions/spaces/workshop.js';
import { completeSpace, pushNotification } from '../../actions/app.js';
import { WORKSHOP_DOODLES } from '../../data/oriHubData.js';
import { selectCompletedSpaces } from '../../selectors.js';
import { DoodleIcon } from '../../components/common/DoodleGraphic.jsx';

export default function WorkshopSpacePage() {
  const dispatch = useDispatch();
  const selectedId = useSelector((state) => state.spaceWorkshop.selectedDoodleId) || 'smile';
  const done = useSelector(selectCompletedSpaces).includes('workshop');

  const activeDoodle =
    WORKSHOP_DOODLES.find((d) => d.id === selectedId) || WORKSHOP_DOODLES[0];
  const leftDoodles = WORKSHOP_DOODLES.slice(0, 3);
  const rightDoodles = WORKSHOP_DOODLES.slice(3, 6);

  const handleCustomize = () => {
    if (!done) {
      dispatch(completeSpace({ spaceId: 'workshop', reward: 5 }));
    }
    dispatch(
      pushNotification({
        title: '定制方案已保存',
        message: done
          ? `已切换印花：${activeDoodle.name}`
          : `已保存「${activeDoodle.name}」印花并获得 +5 游戏币`,
        tone: 'success',
      })
    );
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <header className="h-14 px-4 sm:px-6 max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link to="/spaces" className="inline-flex items-center gap-1 text-sm text-neutral-300 hover:text-white min-h-[44px]">
          <ChevronLeft className="w-4 h-4" />
          返回
        </Link>
        <span className="text-xs tracking-[0.2em] font-semibold">MADE FOR YOU</span>
        <span className="text-xs text-neutral-400">{done ? '已打卡' : '+5 币'}</span>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col items-center justify-center">
        <div className="w-full grid grid-cols-12 gap-3 sm:gap-6 items-center">
          {/* 左侧 3 个涂鸦 */}
          <div className="col-span-3 flex flex-col gap-3">
            {leftDoodles.map((d) => {
              const active = d.id === selectedId;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => dispatch(setWorkshopDoodle(d.id))}
                  className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-2 gap-1 transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-neutral-950 border-white'
                      : 'bg-neutral-900 text-neutral-200 border-neutral-800 hover:border-neutral-500'
                  }`}
                >
                  <DoodleIcon id={d.symbol} size={28} color="currentColor" />
                  <span className="text-[10px] font-medium truncate">{d.label}</span>
                </button>
              );
            })}
          </div>

          {/* 中央实时预览 T 恤 */}
          <div className="col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[280px] aspect-[5/6] flex items-center justify-center">
              <svg
                viewBox="0 0 240 280"
                className="w-full h-full drop-shadow-2xl"
                aria-label="定制 T 恤预览"
              >
                <path
                  d="M68 24 L92 16 C100 32 140 32 148 16 L172 24 L228 66 L204 114 L178 96 L178 262 L62 262 L62 96 L36 114 L12 66 Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M92 16 C100 32 140 32 148 16"
                  fill="none"
                  stroke="#D4D4D4"
                  strokeWidth="2"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center pb-4 text-neutral-950">
                <DoodleIcon id={activeDoodle.symbol} size={74} color="#111111" />
              </div>
            </div>
            <div className="text-center mt-5">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight">
                STAN SMITH {activeDoodle.name}
              </h1>
              <p className="text-xs text-neutral-400 mt-1">{activeDoodle.desc}</p>
            </div>
          </div>

          {/* 右侧 3 个涂鸦 */}
          <div className="col-span-3 flex flex-col gap-3">
            {rightDoodles.map((d) => {
              const active = d.id === selectedId;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => dispatch(setWorkshopDoodle(d.id))}
                  className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-2 gap-1 transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-neutral-950 border-white'
                      : 'bg-neutral-900 text-neutral-200 border-neutral-800 hover:border-neutral-500'
                  }`}
                >
                  <DoodleIcon id={d.symbol} size={28} color="currentColor" />
                  <span className="text-[10px] font-medium truncate">{d.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="sticky bottom-0 bg-gradient-to-t from-black via-black/95 to-transparent px-4 py-4 safe-bottom">
        <div className="max-w-md mx-auto flex flex-col gap-2">
          <button
            type="button"
            onClick={handleCustomize}
            className="w-full h-12 rounded-full bg-white text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            {done ? (
              <>
                <Check className="w-4 h-4 text-[#166534]" strokeWidth={2.5} />
                更新我的定制涂鸦
              </>
            ) : (
              <>
                点击定制并完成打卡 (+5 币)
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
          {done && (
            <Link to="/spaces/experience" className="text-center text-xs text-neutral-400 hover:text-white py-1">
              前往下一站：最佳体验 →
            </Link>
          )}
        </div>
      </footer>
    </div>
  );
}
