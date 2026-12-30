/**
 * @file reducers/games/detail.js
 * @description 游戏详情页 reducer（加载/规则/得分/三态结算）。
 */

import {
  GAME_DETAIL_RESET,
  GAME_DETAIL_SET_PHASE,
  GAME_DETAIL_SET_RESULT,
  GAME_DETAIL_SET_RULES_OPEN,
  GAME_DETAIL_SET_SCORE,
} from '../../actions/games/detail.js';

export const initialGameDetailState = {
  phase: 'loading', // 'loading' | 'playing' | 'result'
  rulesOpen: false,
  score: 0,
  outcome: null, // null | 'first_clear' | 'failed' | 'repeat_clear'
  rewardCoins: 0,
};

export default function gameDetailReducer(state = initialGameDetailState, action) {
  switch (action.type) {
    case GAME_DETAIL_SET_PHASE:
      return { ...state, phase: action.payload };
    case GAME_DETAIL_SET_RULES_OPEN:
      return { ...state, rulesOpen: action.payload };
    case GAME_DETAIL_SET_SCORE:
      return { ...state, score: action.payload };
    case GAME_DETAIL_SET_RESULT:
      return {
        ...state,
        phase: 'result',
        outcome: action.payload.outcome,
        score: action.payload.score,
        rewardCoins: action.payload.rewardCoins,
      };
    case GAME_DETAIL_RESET:
      return initialGameDetailState;
    default:
      return state;
  }
}
