/**
 * @file reducers/home/index.js
 * @description HUB 地图总入口 reducer。
 */

import {
  HOME_SET_ACTIVE_POI,
  HOME_SET_DRAWER_OPEN,
  HOME_SET_FOCUS_POI,
  HOME_SET_LAST_RAIN_REWARD,
  HOME_SET_RAIN_MODAL,
} from '../../actions/home/index.js';

export const initialHomeState = {
  activePoi: null,
  rainModal: null, // null | 'rules' | 'entry' | 'success'
  focusPoiId: null,
  drawerOpen: false,
  lastRainReward: 5,
};

export default function homeReducer(state = initialHomeState, action) {
  switch (action.type) {
    case HOME_SET_ACTIVE_POI:
      return { ...state, activePoi: action.payload };
    case HOME_SET_RAIN_MODAL:
      return { ...state, rainModal: action.payload };
    case HOME_SET_FOCUS_POI:
      return { ...state, focusPoiId: action.payload };
    case HOME_SET_DRAWER_OPEN:
      return { ...state, drawerOpen: action.payload };
    case HOME_SET_LAST_RAIN_REWARD:
      return { ...state, lastRainReward: action.payload };
    default:
      return state;
  }
}
