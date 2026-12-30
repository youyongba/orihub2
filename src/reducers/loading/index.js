/**
 * @file reducers/loading/index.js
 * @description 加载页 reducer。
 */

import { LOADING_RESET, LOADING_SET_PROGRESS } from '../../actions/loading/index.js';

export const initialLoadingState = {
  progress: 0,
};

export default function loadingReducer(state = initialLoadingState, action) {
  switch (action.type) {
    case LOADING_SET_PROGRESS:
      return { ...state, progress: action.payload };
    case LOADING_RESET:
      return initialLoadingState;
    default:
      return state;
  }
}
