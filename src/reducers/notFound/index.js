/**
 * @file reducers/notFound/index.js
 * @description 404 页面 reducer。
 */

import { NOT_FOUND_SET_LAST_PATH } from '../../actions/notFound/index.js';

export const initialNotFoundState = {
  lastMissingPath: '',
};

export default function notFoundReducer(state = initialNotFoundState, action) {
  switch (action.type) {
    case NOT_FOUND_SET_LAST_PATH:
      return { ...state, lastMissingPath: action.payload };
    default:
      return state;
  }
}
