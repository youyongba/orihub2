/**
 * @file actions/invite/index.js
 * @description 好友邀请页 actions（规则弹窗、分享海报、分享成功态）。
 */

export const INVITE_SET_MODAL = 'invite/SET_MODAL';

export const setInviteModal = (mode) => ({
  type: INVITE_SET_MODAL,
  payload: mode || null, // null | 'rules' | 'poster' | 'success'
});
