/**
 * @file pages/invite/index.jsx
 * @description ⑤ 任务列表 — 好友邀请页（已邀请列表 + 邀请奖励规则弹窗 + 分享海报 + 分享成功弹窗）。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Check, Share2 } from 'lucide-react';
import { setInviteModal } from '../../actions/invite/index.js';
import { addInvitedFriend, pushNotification } from '../../actions/app.js';
import { INVITE_RULES } from '../../data/oriHubData.js';
import { selectInvitedFriends } from '../../selectors.js';
import { MockQrCode } from '../../components/common/DoodleGraphic.jsx';
import SheetModal from '../../components/common/SheetModal.jsx';

export default function InvitePage() {
  const dispatch = useDispatch();
  const friends = useSelector(selectInvitedFriends);
  const modal = useSelector((state) => state.invite.modal);

  const todayCount = Math.min(5, friends.length);
  const earnedCoins = friends.reduce((sum, f) => sum + (f.reward || 5), 0);

  const handleShareSuccess = () => {
    const names = ['Alex', 'Mia', 'Noah', 'Chloe', 'Leo'];
    const name = names[friends.length % names.length];
    dispatch(addInvitedFriend({ name, reward: 5 }));
    dispatch(setInviteModal('success'));
    dispatch(
      pushNotification({
        title: '分享成功',
        message: `好友 ${name} 已接受邀请（演示），获得 +5 游戏币`,
        tone: 'success',
      })
    );
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* 深色概览卡片 */}
      <section className="rounded-3xl bg-neutral-950 text-white p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-neutral-400">好友邀请 · MGM</p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              邀请好友一起闯关
            </h1>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs text-neutral-400">累计获币</p>
            <p className="text-2xl font-bold tabular-nums mt-0.5">+{earnedCoins} 币</p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-300">
          <span className="tabular-nums">今日进度 {todayCount} / 5 位</span>
          <button
            type="button"
            onClick={() => dispatch(setInviteModal('rules'))}
            className="hover:text-white underline underline-offset-4 cursor-pointer"
          >
            查看邀请奖励规则
          </button>
        </div>
      </section>

      {/* 已邀请好友列表 */}
      <section className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 mb-6">
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-sm font-semibold">已邀请好友</h2>
          <span className="text-xs text-neutral-500 tabular-nums">共 {friends.length} 位</span>
        </div>

        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {friends.map((friend) => (
            <div key={friend.id} className="flex items-center justify-between py-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-semibold flex items-center justify-center">
                  {friend.initial}
                </div>
                <div>
                  <p className="text-sm font-medium">{friend.name}</p>
                  <p className="text-xs text-neutral-500">{friend.time}</p>
                </div>
              </div>
              <span className="text-xs font-semibold tabular-nums text-[#166534] dark:text-emerald-400">
                +{friend.reward} 币
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 操作区 */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => dispatch(setInviteModal('poster'))}
          className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          生成分享海报 · 邀请好友
        </button>

        <div className="flex items-center justify-center gap-5 pt-2 text-xs text-neutral-500">
          <Link to="/invite/landing" className="hover:text-neutral-900 dark:hover:text-white hover:underline inline-flex items-center gap-1">
            预览好友落地页
            <ArrowRight className="w-3 h-3" />
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/wecom" className="hover:text-neutral-900 dark:hover:text-white hover:underline">
            添加企微领 +3 币
          </Link>
        </div>
      </div>

      {/* 邀请奖励规则弹窗 */}
      <SheetModal
        open={modal === 'rules'}
        onClose={() => dispatch(setInviteModal(null))}
        title="邀请奖励规则"
      >
        <ul className="space-y-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
          {INVITE_RULES.map((rule, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="text-neutral-400 tabular-nums">{i + 1}.</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => dispatch(setInviteModal(null))}
          className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
        >
          我知道了 · 返回邀请
        </button>
      </SheetModal>

      {/* 分享海报弹窗 */}
      <SheetModal
        open={modal === 'poster'}
        onClose={() => dispatch(setInviteModal(null))}
        title="分享海报"
        subtitle="长按或点击保存海报分享给好友"
      >
        <div className="rounded-2xl bg-neutral-100 dark:bg-neutral-800 p-6 text-center mb-5">
          <p className="text-xs tracking-[0.2em] text-neutral-500">adidas ORI HUB</p>
          <h3 className="text-xl font-bold tracking-tight mt-2">一起闯关，赢 Stan Smith</h3>
          <p className="text-xs text-neutral-500 mt-1.5 mb-5">接受邀请即享新人游戏币礼遇</p>
          <div className="flex justify-center">
            <MockQrCode size={140} />
          </div>
          <p className="text-[11px] text-neutral-500 mt-3">长按识别二维码进入活动</p>
        </div>

        <button
          type="button"
          onClick={handleShareSuccess}
          className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
        >
          保存海报 · 分享给好友
        </button>
      </SheetModal>

      {/* 分享成功弹窗 */}
      <SheetModal
        open={modal === 'success'}
        onClose={() => dispatch(setInviteModal(null))}
        showClose={false}
      >
        <div className="text-center py-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#166534] text-white flex items-center justify-center mb-4">
            <Check className="w-7 h-7" strokeWidth={2.5} />
          </div>
          <h3 className="text-lg font-semibold">分享成功</h3>
          <p className="text-4xl font-bold tabular-nums mt-3">+5</p>
          <p className="text-xs text-neutral-500 mt-1.5">奖励已同步至你的游戏币账户</p>
          <button
            type="button"
            onClick={() => dispatch(setInviteModal('poster'))}
            className="w-full h-12 mt-6 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
          >
            继续邀请
          </button>
          <button
            type="button"
            onClick={() => dispatch(setInviteModal(null))}
            className="w-full mt-3 py-2 text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
          >
            返回好友列表
          </button>
        </div>
      </SheetModal>
    </div>
  );
}
