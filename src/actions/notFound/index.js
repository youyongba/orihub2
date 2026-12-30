/**
 * @file actions/notFound/index.js
 * @description 404 页面 actions。
 */

export const NOT_FOUND_SET_LAST_PATH = 'notFound/SET_LAST_PATH';

export const setNotFoundLastPath = (path) => ({
  type: NOT_FOUND_SET_LAST_PATH,
  payload: path || '',
});
