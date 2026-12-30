/**
 * @file reducers/spaces/partnership.js
 * @description 品牌空间·PARTNERSHIP reducer。
 */

import { PARTNERSHIP_SET_TAB } from '../../actions/spaces/partnership.js';

export const initialPartnershipState = {
  tab: 'partnership',
};

export default function partnershipReducer(state = initialPartnershipState, action) {
  switch (action.type) {
    case PARTNERSHIP_SET_TAB:
      return { ...state, tab: action.payload };
    default:
      return state;
  }
}
