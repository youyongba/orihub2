/**
 * @file reducers/spaces/center.js
 * @description 品牌空间·绿尾中心 reducer。
 */

import { CENTER_SET_ACTIVE_TILE } from '../../actions/spaces/center.js';

export const initialCenterState = {
  activeTileId: null,
};

export default function centerReducer(state = initialCenterState, action) {
  switch (action.type) {
    case CENTER_SET_ACTIVE_TILE:
      return { ...state, activeTileId: action.payload };
    default:
      return state;
  }
}
