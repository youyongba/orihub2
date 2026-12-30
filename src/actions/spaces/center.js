/**
 * @file actions/spaces/center.js
 * @description 品牌空间·绿尾中心 actions。
 */

export const CENTER_SET_ACTIVE_TILE = 'spacesCenter/SET_ACTIVE_TILE';

export const setCenterActiveTile = (tileId) => ({
  type: CENTER_SET_ACTIVE_TILE,
  payload: tileId || null,
});
