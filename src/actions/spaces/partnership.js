/**
 * @file actions/spaces/partnership.js
 * @description 品牌空间·PARTNERSHIP actions。
 */

export const PARTNERSHIP_SET_TAB = 'spacesPartnership/SET_TAB';

export const setPartnershipTab = (tab) => ({
  type: PARTNERSHIP_SET_TAB,
  payload: tab || 'partnership',
});
