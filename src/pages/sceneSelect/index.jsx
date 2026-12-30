/**
 * @file pages/sceneSelect/index.jsx
 * @description ① 登录流程 — 选择场景弹窗页（选择 5 大游戏场景 Zoom 进入地图 / 随便逛逛）。
 */

import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, CircleDot, Coffee, Palette, Shirt, Zap } from 'lucide-react';
import { setHighlightScene } from '../../actions/sceneSelect/index.js';
import { selectScene } from '../../actions/app.js';
import { setFocusPoi } from '../../actions/home/index.js';
import { ASSETS, GAMES } from '../../data/oriHubData.js';
import SafeImage from '../../components/common/SafeImage.jsx';

const SCENE_ICONS = {
  tennis: CircleDot,
  skate: Zap,
  'art-puzzle': Palette,
  'look-match': Shirt,
  memory: Coffee,
};

export default function SceneSelectPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const highlighted = useSelector((state) => state.sceneSelect.highlightedSceneId) || 'tennis';

  const handleConfirm = () => {
    dispatch(selectScene(highlighted));
    dispatch(setFocusPoi(highlighted));
    navigate('/');
  };

  const handleBrowse = () => {
    dispatch(selectScene(null));
    dispatch(setFocusPoi(null));
    navigate('/');
  };

  return (
    <div
      className="relative min-h-screen bg-neutral-900 flex items-center justify-center p-4 overflow-hidden"
      onClick={handleBrowse}
    >
      <SafeImage
        src={ASSETS.courtHero}
        alt="ORI HUB 地图预览"
        className="absolute inset-0 w-full h-full opacity-30"
        imgClassName="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div
        className="relative z-10 w-full max-w-lg bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <p className="text-xs font-medium tracking-widest text-neutral-500">adidas</p>
          <h1 className="text-2xl font-bold tracking-tight mt-1">STAN SMITH</h1>
          <p className="text-sm text-neutral-500 mt-2">
            选择任意场景进入地图，将自动聚焦至对应游戏点位
          </p>
        </div>

        <div className="grid grid-cols-5 gap-2 sm:gap-3 mb-7">
          {GAMES.map((game) => {
            const Icon = SCENE_ICONS[game.id] || CircleDot;
            const active = highlighted === game.id;
            return (
              <button
                key={game.id}
                type="button"
                onClick={() => dispatch(setHighlightScene(game.id))}
                className={`flex flex-col items-center gap-2 py-3 px-1.5 rounded-2xl border transition-all cursor-pointer min-h-[84px] ${
                  active
                    ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950 dark:border-white'
                    : 'bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-medium text-center leading-tight">
                  {game.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          className="w-full h-12 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer"
        >
          确定前往
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleBrowse}
          className="w-full mt-3 py-2.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          随便逛逛 · 自行探索
        </button>

        <p className="text-center text-[11px] text-neutral-400 mt-2">
          点击空白区域也可直接关闭弹窗进入地图
        </p>
      </div>
    </div>
  );
}
