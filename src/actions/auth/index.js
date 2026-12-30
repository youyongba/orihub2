/**
 * @file actions/auth/index.js
 * @description 会员授权页 actions（与 pages/auth/index.jsx 对应）。
 */

export const AUTH_TOGGLE_AGREEMENT = 'auth/TOGGLE_AGREEMENT';
export const AUTH_SET_ERROR = 'auth/SET_ERROR';
export const AUTH_SET_STATUS = 'auth/SET_STATUS';

export const toggleAgreement = (key) => ({
  type: AUTH_TOGGLE_AGREEMENT,
  payload: key,
});

export const setAuthError = (message) => ({
  type: AUTH_SET_ERROR,
  payload: message || null,
});

export const setAuthStatus = (status) => ({
  type: AUTH_SET_STATUS,
  payload: status,
});
