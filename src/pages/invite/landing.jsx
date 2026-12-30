/**
 * @file pages/invite/landing.jsx
 * @description ⑤ 任务列表 — 好友邀请落地页。
 */

import { Link, useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { setInviteLandingDecision } from '../../actions/invite/landing.js';
import { addCoins, pushNotification } from '../../actions/app.js';
import OriBrandMark from '../../components/common/OriBrandMark.jsx';

const PERKS = [
  '加入即享新人探索初始游戏币礼包',
  '畅玩 5 款全屏 Stan Smith 主题互动挑战',
  '解锁 6 大品牌空间数字票根与定制印花',
];

export default function InviteLandingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAccept = () => {
    dispatch(setInviteLandingDecision('accepted'));
    dispatch(addCoins(5));
    dispatch(
      pushNotification({
        title: '已接受好友邀请',
        message: '新人礼包 +5 游戏币已到账',
        tone: 'success',
      })
    );
    navigate('/');
  };

  const handleDecline = () => {
    dispatch(setInviteLandingDecision('declined'));
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex flex-col">
      <header className="h-14 px-4 sm:px-6 max-w-2xl w-full mx-auto flex items-center justify-between">
        <Link to="/invite" className="inline-flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white min-h-[44px]">
          <ChevronLeft className="w-4 h-4" />
          返回
        </Link>
        <OriBrandMark compact />
        <span className="w-10" />
      </header>

      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="max-w-md w-full bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-7 sm:p-9 text-center">
          <p className="text-xs text-neutral-500 tracking-widest">INVITATION</p>
          <h1 className="text-2xl font-bold tracking-tight mt-2">好友邀请你一起玩</h1>
          <p className="text-sm text-neutral-500 mt-2">
            加入 ORI HUB，完成 Stan Smith 互动地图打卡
          </p>

          <ul className="mt-7 mb-8 space-y-3 text-left border-y border-neutral-100 dark:border-neutral-800 py-5">
            {PERKS.map((perk, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                <Check className="w-4 h-4 text-[#166534] dark:text-emerald-400 mt-0.5 shrink-0" strokeWidth={2.5} />
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleAccept}
            className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            接受邀请 · 立即加入
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleDecline}
            className="w-full mt-3 py-2.5 text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
          >
            暂不加入
          </button>
        </div>
      </main>
    </div>
  );
}
