/**
 * @file pages/spaces/exhibition.jsx
 * @description ④ 品牌空间·STAN影展（暗色策展页 + 数字票根弹窗）。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { setExhibitionTicketOpen } from '../../actions/spaces/exhibition.js';
import { completeSpace, pushNotification } from '../../actions/app.js';
import { ASSETS } from '../../data/oriHubData.js';
import { selectCompletedSpaces } from '../../selectors.js';
import SafeImage from '../../components/common/SafeImage.jsx';
import SheetModal from '../../components/common/SheetModal.jsx';

export default function ExhibitionSpacePage() {
  const dispatch = useDispatch();
  const ticketOpen = useSelector((state) => state.spaceExhibition.ticketOpen);
  const done = useSelector(selectCompletedSpaces).includes('exhibition');

  const handleComplete = () => {
    if (!done) {
      dispatch(completeSpace({ spaceId: 'exhibition', reward: 5 }));
      dispatch(
        pushNotification({
          title: 'STAN 影展已打卡',
          message: '获得 +5 游戏币',
          tone: 'success',
        })
      );
    }
    dispatch(setExhibitionTicketOpen(true));
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <header className="h-14 px-4 sm:px-6 max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link to="/spaces" className="inline-flex items-center gap-1 text-sm text-neutral-300 hover:text-white min-h-[44px]">
          <ChevronLeft className="w-4 h-4" />
          返回
        </Link>
        <span className="text-xs tracking-widest text-neutral-400">STAN 影展</span>
        <span className="text-xs text-neutral-400">{done ? '已打卡' : '+5 币'}</span>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="text-center lg:text-left">
          <p className="text-xs tracking-[0.22em] text-neutral-400">adidas</p>
          <p className="text-sm font-medium tracking-[0.18em] mt-1">STAN SMITH</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-6 text-balance">
            ONE STAN FITS ALL
          </h1>
          <p className="text-sm text-neutral-400 leading-relaxed mt-5 max-w-md mx-auto lg:mx-0">
            以纯净黑白影像致敬 1971 年以来的网球经典。每一帧光影都在记录同一双鞋如何融入截然不同的当代生活。
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 max-w-sm mx-auto lg:mx-0 border-t border-neutral-800 pt-6 text-left">
            <div>
              <p className="text-xs text-neutral-500">展厅编号</p>
              <p className="text-sm font-semibold mt-1 tabular-nums">HALL 01 — 1971</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">开放时段</p>
              <p className="text-sm font-semibold mt-1">每日 10:00 — 22:00</p>
            </div>
          </div>
        </div>

        {/* 展览海报票根卡片 */}
        <div className="max-w-sm w-full mx-auto">
          <div className="bg-white text-neutral-950 rounded-2xl overflow-hidden shadow-2xl">
            <SafeImage
              src={ASSETS.exhibitionPoster}
              alt="STAN 影展海报"
              className="aspect-[3/4] w-full"
            />
            <div className="p-5 flex items-center justify-between border-t border-dashed border-neutral-300">
              <div>
                <p className="text-xs text-neutral-500">数字观展凭证</p>
                <p className="text-base font-bold tracking-tight mt-0.5">STAN 影展 · NO. 01971</p>
              </div>
              <span className="text-xs font-semibold tabular-nums text-[#166534]">ADMIT 1</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="sticky bottom-0 bg-gradient-to-t from-black via-black/95 to-transparent px-4 py-4 safe-bottom">
        <div className="max-w-md mx-auto">
          <button
            type="button"
            onClick={handleComplete}
            className="w-full h-12 rounded-full bg-white text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-neutral-100 cursor-pointer"
          >
            {done ? '查看数字观展票根' : '点击前往 · 完成打卡 (+5 币)'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

      <SheetModal
        open={ticketOpen}
        onClose={() => dispatch(setExhibitionTicketOpen(false))}
        title="已解锁 STAN 影展凭证"
        dark
      >
        <div className="text-center py-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#166534] text-white flex items-center justify-center mb-4">
            <Check className="w-6 h-6" strokeWidth={2.5} />
          </div>
          <p className="text-sm text-neutral-300">任务记录已更新，可继续前往下一个品牌空间。</p>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/spaces/center"
              onClick={() => dispatch(setExhibitionTicketOpen(false))}
              className="w-full h-11 rounded-full bg-white text-neutral-950 text-sm font-semibold flex items-center justify-center"
            >
              前往下一站：绿尾中心
            </Link>
            <Link
              to="/"
              onClick={() => dispatch(setExhibitionTicketOpen(false))}
              className="text-xs text-neutral-400 py-2 hover:text-white"
            >
              返回 HUB 地图
            </Link>
          </div>
        </div>
      </SheetModal>
    </div>
  );
}
