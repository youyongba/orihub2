/**
 * @file reducers/wecom/index.js
 * @description 添加企微页 reducer。
 */

import { WECOM_SET_STEP } from '../../actions/wecom/index.js';

export const initialWecomState = {
  step: 'qr', // 'qr' | 'chat' | 'success'
};

export default function wecomReducer(state = initialWecomState, action) {
  switch (action.type) {
    case WECOM_SET_STEP:
      return { ...state, step: action.payload };
    default:
      return state;
  }
}
