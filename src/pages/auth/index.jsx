/**
 * @file pages/auth/index.jsx
 * @description ① 登录流程 — 会员授权页（官方授权弹窗形态、协议勾选与失败重试）。
 */

import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Check, X } from 'lucide-react';
import { setAuthError, setAuthStatus, toggleAgreement } from '../../actions/auth/index.js';
import { pushNotification, setAuth } from '../../actions/app.js';
import { ASSETS } from '../../data/oriHubData.js';
import SafeImage from '../../components/common/SafeImage.jsx';
import OriBrandMark from '../../components/common/OriBrandMark.jsx';

const AGREEMENT_ITEMS = [
  { key: 'member', label: '我已阅读并同意 adiclub 会员条款与细则' },
  { key: 'privacy', label: '我已阅读并同意隐私政策与信息收集说明' },
  { key: 'sensitive', label: '同意授权个人敏感信息清单（可选演示项）' },
];

export default function AuthPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { agreements, status, error } = useSelector((state) => state.auth);

  const handleAuthorize = () => {
    if (!agreements.member || !agreements.privacy) {
      dispatch(setAuthStatus('failed'));
      dispatch(setAuthError('请先勾选会员条款与隐私政策后再继续登录。'));
      return;
    }

    dispatch(setAuthStatus('success'));
    dispatch(setAuthError(null));
    dispatch(setAuth({ isAuthorized: true, memberName: 'adiclub 会员' }));
    dispatch(
      pushNotification({
        title: '授权成功',
        message: '已同步 adiclub 会员身份，请选择体验场景。',
        tone: 'success',
      })
    );
    navigate('/scene-select');
  };

  return (
    <div className="relative min-h-screen bg-neutral-900 flex items-end sm:items-center justify-center overflow-hidden">
      <SafeImage
        src={ASSETS.courtHero}
        alt="ORI HUB 地图背景"
        className="absolute inset-0 w-full h-full opacity-30"
        imgClassName="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 w-full max-w-md bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 rounded-t-3xl sm:rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 p-6 sm:p-7 safe-bottom">
        <div className="flex items-center justify-between mb-6">
          <OriBrandMark compact />
          <Link
            to="/"
            aria-label="关闭授权弹窗并返回地图"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </Link>
        </div>

        <div className="text-center mb-6">
          <h1 className="text-xl font-semibold tracking-tight">请授权登录</h1>
          <p className="text-xs text-neutral-500 mt-1.5">
            登录后可同步游戏币余额、任务进度与好友邀请奖励
          </p>
        </div>

        <button
          type="button"
          onClick={handleAuthorize}
          className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer mb-5"
        >
          手机号一键登录
        </button>

        <div className="space-y-3 mb-5">
          {AGREEMENT_ITEMS.map((item) => {
            const checked = agreements[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => dispatch(toggleAgreement(item.key))}
                className="w-full flex items-start gap-2.5 text-left text-xs text-neutral-600 dark:text-neutral-400 min-h-[32px] cursor-pointer"
              >
                <span
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                    checked
                      ? 'bg-neutral-950 border-neutral-950 text-white dark:bg-white dark:border-white dark:text-neutral-950'
                      : 'border-neutral-300 dark:border-neutral-600'
                  }`}
                >
                  {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                </span>
                <span className="leading-relaxed">{item.label}</span>
              </button>
            );
          })}
        </div>

        {status === 'failed' && error && (
          <p className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 rounded-lg px-3 py-2.5 mb-4">
            {error}
          </p>
        )}

        <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
          <Link to="/entry" className="hover:underline">
            返回入口
          </Link>
          <Link to="/scene-select" className="hover:underline">
            稍后登录，先看场景
          </Link>
        </div>
      </div>
    </div>
  );
}
