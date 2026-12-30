/**
 * @file actions/games/detail.js
 * @description 游戏详情页 actions（加载页、规则弹窗、进行中、三态通关弹窗）。
 */

export const GAME_DETAIL_SET_PHASE = 'gamesDetail/SET_PHASE';
export const GAME_DETAIL_SET_RULES_OPEN = 'gamesDetail/SET_RULES_OPEN';
export const GAME_DETAIL_SET_SCORE = 'gamesDetail/SET_SCORE';
export const GAME_DETAIL_SET_RESULT = 'gamesDetail/SET_RESULT';
export const GAME_DETAIL_RESET = 'gamesDetail/RESET';

export const setGamePhase = (phase) => ({
  type: GAME_DETAIL_SET_PHASE,
  payload: phase, // 'loading' | 'playing' | 'result'
});

export const setGameRulesOpen = (open) => ({
  type: GAME_DETAIL_SET_RULES_OPEN,
  payload: Boolean(open),
});

export const setGameScore = (score) => ({
  type: GAME_DETAIL_SET_SCORE,
  payload: Number(score) || 0,
});

export const setGameResult = ({ outcome, score, rewardCoins }) => ({
  type: GAME_DETAIL_SET_RESULT,
  payload: { outcome, score: Number(score) || 0, rewardCoins: Number(rewardCoins) || 0 },
});

export const resetGameDetail = () => ({
  type: GAME_DETAIL_RESET,
});
