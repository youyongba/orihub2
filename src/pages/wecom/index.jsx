/**
 * @file pages/wecom/index.jsx
 * @description ⑤ 任务列表 — 添加企微三态链路（二维码页 → 企微引导聊天页 → 添加企微成功弹窗）。
 */

import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { setWecomStep } from '../../actions/wecom/index.js';
import { completeWecom, pushNotification } from '../../actions/app.js';
import { selectWecomAdded } from '../../selectors.js';
import { MockQrCode } from '../../components/common/DoodleGraphic.jsx';
import SheetModal from '../../components/common/SheetModal.jsx';

export default function WecomPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const step = useSelector((state) => state.wecom.step) || 'qr';
  const alreadyAdded = useSelector(selectWecomAdded);

  const handleFinish = () => {
    if (!alreadyAdded) {
      dispatch(completeWecom(3));
      dispatch(
        pushNotification({
          title: '添加企微成功',
          message: '获得 +3 游戏币奖励',
          tone: 'success',
        })
      );
    }
    dispatch(setWecomStep('success'));
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex flex-col">
      <header className="h-14 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4 sm:px-6">
        <div className="max-w-2xl h-full mx-auto flex items-center justify-between">
          <Link to="/tasks" className="inline-flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white min-h-[44px]">
            <ChevronLeft className="w-4 h-4" />
            返回
          </Link>
          <span className="text-sm font-semibold">
            {step === 'chat' ? 'adidas ORI HUB 企微' : '添加企微'}
          </span>
          <span className="text-xs text-neutral-500">{alreadyAdded ? '已完成' : '+3 币'}</span>
        </div>
      </header>

      <main className="flex-1 max-w-md w-full mx-auto px-4 py-10 flex flex-col justify-center">
        {step === 'chat' ? (
          <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
            <div className="p-5 space-y-4 bg-neutral-100/70 dark:bg-neutral-950/60 min-h-[340px]">
              <p className="text-[11px] text-center text-neutral-400">刚刚</p>
              <div className="flex items-start gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-neutral-950 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  OH
                </div>
                <div className="bg-white dark:bg-neutral-800 rounded-2xl rounded-tl-sm p-3.5 text-sm leading-relaxed border border-neutral-200 dark:border-neutral-700">
                  欢迎加入 adidas ORI HUB！点击下方卡片返回地图，即可自动领取{' '}
                  <strong className="font-semibold">+3 游戏币</strong>。
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-neutral-950 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  OH
                </div>
                <button
                  type="button"
                  onClick={handleFinish}
                  className="text-left bg-white dark:bg-neutral-800 rounded-2xl p-4 border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 transition-colors cursor-pointer w-64"
                >
                  <p className="text-xs text-neutral-500">小程序卡片</p>
                  <p className="text-sm font-semibold mt-1">ORI HUB 一起玩</p>
                  <p className="text-xs text-[#166534] dark:text-emerald-400 mt-2 inline-flex items-center gap-1 font-medium">
                    点击领取 +3 币
                    <ArrowRight className="w-3 h-3" />
                  </p>
                </button>
              </div>
            </div>

            <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
              <button
                type="button"
                onClick={handleFinish}
                className="w-full h-11 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
              >
                确认添加并领取奖励
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-8 text-center">
            <h1 className="text-xl font-bold tracking-tight">添加企微 · 发现专属</h1>
            <p className="text-xs text-neutral-500 mt-1.5 mb-7">
              长按识别二维码，添加 adidas ORI HUB 专属顾问
            </p>

            <div className="flex justify-center mb-6">
              <MockQrCode size={168} />
            </div>

            <p className="text-xs text-neutral-500 mb-6">
              添加成功后自动发放 <span className="font-semibold text-neutral-900 dark:text-white tabular-nums">+3 游戏币</span>
            </p>

            <button
              type="button"
              onClick={() => dispatch(setWecomStep('chat'))}
              className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
            >
              长按识别 · 添加企微
            </button>
          </div>
        )}
      </main>

      <SheetModal
        open={step === 'success'}
        onClose={() => {
          dispatch(setWecomStep('qr'));
          navigate('/');
        }}
        showClose={false}
      >
        <div className="text-center py-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#166534] text-white flex items-center justify-center mb-4">
            <Check className="w-7 h-7" strokeWidth={2.5} />
          </div>
          <h2 className="text-lg font-semibold">添加企微成功</h2>
          <p className="text-4xl font-bold tabular-nums mt-3">+3</p>
          <p className="text-xs text-neutral-500 mt-1.5">游戏币已发放至账户</p>
          <button
            type="button"
            onClick={() => {
              dispatch(setWecomStep('qr'));
              navigate('/');
            }}
            className="w-full h-12 mt-6 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold cursor-pointer"
          >
            收下 · 继续探索
          </button>
        </div>
      </SheetModal>
    </div>
  );
}
