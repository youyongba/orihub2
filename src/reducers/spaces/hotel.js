/**
 * @file reducers/spaces/hotel.js
 * @description 品牌空间·STAN酒店（画框切换）reducer。
 */

import { HOTEL_SET_FRAME_INDEX } from '../../actions/spaces/hotel.js';

export const initialHotelState = {
  frameIndex: 0,
};

export default function hotelReducer(state = initialHotelState, action) {
  switch (action.type) {
    case HOTEL_SET_FRAME_INDEX:
      return { ...state, frameIndex: action.payload };
    default:
      return state;
  }
}
