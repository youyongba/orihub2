/**
 * @file pages/spaces/hotel.jsx
 * @description ④ 品牌空间·STAN酒店（CONFIRMED 画框左右切换轮播）。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { setHotelFrameIndex } from '../../actions/spaces/hotel.js';
import { completeSpace, pushNotification } from '../../actions/app.js';
import { HOTEL_FRAMES } from '../../data/oriHubData.js';
import { selectCompletedSpaces } from '../../selectors.js';
import SafeImage from '../../components/common/SafeImage.jsx';

export default function HotelSpacePage() {
  const dispatch = useDispatch();
  const frameIndex = useSelector((state) => state.spaceHotel.frameIndex);
  const done = useSelector(selectCompletedSpaces).includes('hotel');

  const safeIdx = ((frameIndex % HOTEL_FRAMES.length) + HOTEL_FRAMES.length) % HOTEL_FRAMES.length;
  const frame = HOTEL_FRAMES[safeIdx];

  const handleComplete = () => {
    if (!done) {
      dispatch(completeSpace({ spaceId: 'hotel', reward: 5 }));
      dispatch(
        pushNotification({
          title: 'STAN 酒店已打卡',
          message: '获得 +5 游戏币',
          tone: 'success',
        })
      );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <header className="h-14 px-4 sm:px-6 max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link to="/spaces" className="inline-flex items-center gap-1 text-sm text-neutral-300 hover:text-white min-h-[44px]">
          <ChevronLeft className="w-4 h-4" />
          返回
        </Link>
        <span className="text-xs tracking-[0.2em] font-semibold">CONFIRMED</span>
        <span className="text-xs text-neutral-400">{done ? '已打卡' : '+5 币'}</span>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col items-center justify-center">
        <div className="text-center mb-8">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">STAN 酒店 · 画框特展</h1>
          <p className="text-xs text-neutral-400 mt-1.5">
            点击左右箭头切换不同馆藏画框（{safeIdx + 1} / {HOTEL_FRAMES.length}）
          </p>
        </div>

        <div className="w-full flex items-center justify-center gap-3 sm:gap-8">
          <button
            type="button"
            onClick={() => dispatch(setHotelFrameIndex(safeIdx - 1))}
            aria-label="上一幅画框"
            className="min-w-[44px] min-h-[44px] rounded-full border border-neutral-700 hover:border-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="w-full max-w-xs sm:max-w-sm bg-neutral-100 p-4 sm:p-5 rounded-lg shadow-2xl">
            <div className="bg-white text-neutral-950 overflow-hidden border border-neutral-300">
              <SafeImage
                src={frame.image}
                alt={frame.title}
                className="aspect-[3/4] w-full"
              />
              <div className="p-4 text-center">
                <h2 className="text-lg font-bold tracking-tight">{frame.title}</h2>
                <p className="text-[11px] text-neutral-500 mt-1">{frame.subtitle}</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dispatch(setHotelFrameIndex(safeIdx + 1))}
            aria-label="下一幅画框"
            className="min-w-[44px] min-h-[44px] rounded-full border border-neutral-700 hover:border-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-neutral-400 text-center max-w-md mt-7 leading-relaxed">
          {frame.desc}
        </p>

        <div className="flex items-center gap-2 mt-5">
          {HOTEL_FRAMES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => dispatch(setHotelFrameIndex(i))}
              aria-label={`切换到 ${item.title}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === safeIdx ? 'w-6 bg-white' : 'w-2 bg-neutral-700 hover:bg-neutral-500'
              }`}
            />
          ))}
        </div>
      </main>

      <footer className="sticky bottom-0 bg-gradient-to-t from-black via-black/95 to-transparent px-4 py-4 safe-bottom">
        <div className="max-w-md mx-auto">
          {done ? (
            <Link
              to="/spaces/workshop"
              className="w-full h-12 rounded-full bg-white text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4 text-[#166534]" strokeWidth={2.5} />
              已打卡 · 前往创享工坊
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleComplete}
              className="w-full h-12 rounded-full bg-white text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              点击前往 · 完成打卡 (+5 币)
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
