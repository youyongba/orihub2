/**
 * @file reducers/invite/landing.js
 * @description 好友邀请落地页 reducer。
 */

import { INVITE_LANDING_SET_DECISION } from '../../actions/invite/landing.js';

export const initialInviteLandingState = {
  decision: 'pending',
};

export default function inviteLandingReducer(state = initialInviteLandingState, action) {
  switch (action.type) {
    case INVITE_LANDING_SET_DECISION:
      return { ...state, decision: action.payload };
    default:
      return state;
  }
}
