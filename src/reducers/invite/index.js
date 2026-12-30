/**
 * @file reducers/invite/index.js
 * @description 好友邀请页 reducer。
 */

import { INVITE_SET_MODAL } from '../../actions/invite/index.js';

export const initialInviteState = {
  modal: null, // null | 'rules' | 'poster' | 'success'
};

export default function inviteReducer(state = initialInviteState, action) {
  switch (action.type) {
    case INVITE_SET_MODAL:
      return { ...state, modal: action.payload };
    default:
      return state;
  }
}
