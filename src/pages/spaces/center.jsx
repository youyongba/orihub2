/**
 * @file pages/spaces/center.jsx
 * @description ④ 品牌空间·绿尾中心（暗色 3×3 九宫格档案画廊 + 弹窗详情）。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { setCenterActiveTile } from '../../actions/spaces/center.js';
import { completeSpace, pushNotification } from '../../actions/app.js';
import { ASSETS, CENTER_GALLERY_TILES } from '../../data/oriHubData.js';
import { selectCompletedSpaces } from '../../selectors.js';
import SheetModal from '../../components/common/SheetModal.jsx';
import SafeImage from '../../components/common/SafeImage.jsx';

export default function CenterSpacePage() {
  const dispatch = useDispatch();
  const activeTileId = useSelector((state) => state.spaceCenter.activeTileId);
  const done = useSelector(selectCompletedSpaces).includes('center');

  const activeTile = CENTER_GALLERY_TILES.find((t) => t.id === activeTileId) || null;

  const handleComplete = () => {
    if (!done) {
      dispatch(completeSpace({ spaceId: 'center', reward: 5 }));
      dispatch(
        pushNotification({
          title: '绿尾中心已打卡',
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
        <span className="text-xs tracking-widest text-neutral-400">绿尾中心</span>
        <span className="text-xs text-neutral-400">{done ? '已打卡' : '+5 币'}</span>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <p className="text-xs tracking-[0.22em] text-neutral-400">adidas</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            'STAN SMITH'
          </h1>
          <p className="text-xs text-neutral-500 mt-2">点击任意九宫画格查看设计档案</p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {CENTER_GALLERY_TILES.map((tile, idx) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => dispatch(setCenterActiveTile(tile.id))}
              className={`group relative aspect-square rounded-xl border transition-all cursor-pointer overflow-hidden flex flex-col justify-between p-3 sm:p-4 text-left ${
                idx === 4
                  ? 'bg-neutral-900 border-[#166534]'
                  : 'bg-neutral-950 border-neutral-800 hover:border-neutral-500'
              }`}
            >
              {idx === 4 ? (
                <>
                  <SafeImage
                    src={ASSETS.exhibitionPoster}
                    alt={tile.title}
                    className="absolute inset-0 w-full h-full opacity-55 group-hover:opacity-80 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </>
              ) : null}
              <span className="relative z-10 text-[11px] font-medium tabular-nums text-neutral-400">
                {tile.code}
              </span>
              <div className="relative z-10">
                <p className="text-[11px] text-neutral-400 mb-0.5 hidden sm:block">{tile.tag}</p>
                <p className="text-xs sm:text-sm font-semibold leading-snug">{tile.title}</p>
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="sticky bottom-0 bg-gradient-to-t from-black via-black/95 to-transparent px-4 py-4 safe-bottom">
        <div className="max-w-md mx-auto">
          {done ? (
            <Link
              to="/spaces/hotel"
              className="w-full h-12 rounded-full bg-white text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4 text-[#166534]" strokeWidth={2.5} />
              已打卡 · 前往 STAN 酒店
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleComplete}
              className="w-full h-12 rounded-full bg-white text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              点击前往 · 完成浏览打卡 (+5 币)
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>

      <SheetModal
        open={Boolean(activeTile)}
        onClose={() => dispatch(setCenterActiveTile(null))}
        title={activeTile?.title}
        subtitle={activeTile ? `${activeTile.code} · ${activeTile.tag}` : ''}
        dark
      >
        {activeTile && (
          <div className="py-2">
            <p className="text-sm text-neutral-300 leading-relaxed mb-6">{activeTile.caption}</p>
            <button
              type="button"
              onClick={() => dispatch(setCenterActiveTile(null))}
              className="w-full h-11 rounded-full bg-white text-neutral-950 text-sm font-semibold cursor-pointer"
            >
              返回九宫档案
            </button>
          </div>
        )}
      </SheetModal>
    </div>
  );
}
