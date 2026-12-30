/**
 * @file actions/games/index.js
 * @description 游戏互动大厅 actions。
 */

export const GAMES_SET_FILTER = 'games/SET_FILTER';

export const setGamesFilter = (filter) => ({
  type: GAMES_SET_FILTER,
  payload: filter || 'all',
});
