/**
 * @file reducers/auth/index.js
 * @description 会员授权页 reducer。
 */

import {
  AUTH_SET_ERROR,
  AUTH_SET_STATUS,
  AUTH_TOGGLE_AGREEMENT,
} from '../../actions/auth/index.js';

export const initialAuthState = {
  agreements: {
    member: true,
    privacy: true,
    sensitive: false,
  },
  status: 'idle', // idle | submitting | failed | success
  error: null,
};

export default function authReducer(state = initialAuthState, action) {
  switch (action.type) {
    case AUTH_TOGGLE_AGREEMENT: {
      const key = action.payload;
      if (!(key in state.agreements)) return state;
      return {
        ...state,
        error: null,
        agreements: {
          ...state.agreements,
          [key]: !state.agreements[key],
        },
      };
    }
    case AUTH_SET_ERROR:
      return { ...state, error: action.payload };
    case AUTH_SET_STATUS:
      return { ...state, status: action.payload };
    default:
      return state;
  }
}
