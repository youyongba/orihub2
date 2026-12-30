/**
 * @file actions/sceneSelect/index.js
 * @description 选择场景页 actions（与 pages/sceneSelect/index.jsx 对应）。
 */

export const SCENE_SET_HIGHLIGHT = 'sceneSelect/SET_HIGHLIGHT';

export const setHighlightScene = (sceneId) => ({
  type: SCENE_SET_HIGHLIGHT,
  payload: sceneId || null,
});
