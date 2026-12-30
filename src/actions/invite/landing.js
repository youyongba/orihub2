/**
 * @file actions/invite/landing.js
 * @description 好友邀请落地页 actions。
 */

export const INVITE_LANDING_SET_DECISION = 'inviteLanding/SET_DECISION';

export const setInviteLandingDecision = (decision) => ({
  type: INVITE_LANDING_SET_DECISION,
  payload: decision, // 'pending' | 'accepted' | 'declined'
});
