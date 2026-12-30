/**
 * @file actions/loading/index.js
 * @description 加载页 actions（与 pages/loading/index.jsx 对应）。
 */

export const LOADING_SET_PROGRESS = 'loading/SET_PROGRESS';
export const LOADING_RESET = 'loading/RESET';

export const setLoadingProgress = (progress) => ({
  type: LOADING_SET_PROGRESS,
  payload: Math.max(0, Math.min(100, Number(progress) || 0)),
});

export const resetLoading = () => ({
  type: LOADING_RESET,
});
