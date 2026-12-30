/**
 * @file reducers/games/index.js
 * @description 游戏互动大厅 reducer。
 */

import { GAMES_SET_FILTER } from '../../actions/games/index.js';

export const initialGamesState = {
  filter: 'all', // all | pending | completed
};

export default function gamesReducer(state = initialGamesState, action) {
  switch (action.type) {
    case GAMES_SET_FILTER:
      return { ...state, filter: action.payload };
    default:
      return state;
  }
}
