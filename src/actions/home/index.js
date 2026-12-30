/**
 * @file actions/home/index.js
 * @description HUB 地图总入口 actions（点位弹窗、红包雨三态弹窗、地图缩放聚焦）。
 */

export const HOME_SET_ACTIVE_POI = 'home/SET_ACTIVE_POI';
export const HOME_SET_RAIN_MODAL = 'home/SET_RAIN_MODAL';
export const HOME_SET_FOCUS_POI = 'home/SET_FOCUS_POI';
export const HOME_SET_DRAWER_OPEN = 'home/SET_DRAWER_OPEN';
export const HOME_SET_LAST_RAIN_REWARD = 'home/SET_LAST_RAIN_REWARD';

export const setActivePoi = (poi) => ({
  type: HOME_SET_ACTIVE_POI,
  payload: poi || null,
});

export const setRainModal = (mode) => ({
  type: HOME_SET_RAIN_MODAL,
  payload: mode || null, // null | 'rules' | 'entry' | 'success'
});

export const setFocusPoi = (poiId) => ({
  type: HOME_SET_FOCUS_POI,
  payload: poiId || null,
});

export const setDrawerOpen = (open) => ({
  type: HOME_SET_DRAWER_OPEN,
  payload: Boolean(open),
});

export const setLastRainReward = (amount) => ({
  type: HOME_SET_LAST_RAIN_REWARD,
  payload: Number(amount) || 5,
});
