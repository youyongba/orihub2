/**
 * @file actions/spaces/index.js
 * @description 品牌空间总览页 actions。
 */

export const SPACES_SET_ACTIVE = 'spaces/SET_ACTIVE';

export const setActiveSpace = (spaceId) => ({
  type: SPACES_SET_ACTIVE,
  payload: spaceId || null,
});
