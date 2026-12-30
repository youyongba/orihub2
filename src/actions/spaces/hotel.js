/**
 * @file actions/spaces/hotel.js
 * @description 品牌空间·STAN酒店（画框切换）actions。
 */

export const HOTEL_SET_FRAME_INDEX = 'spacesHotel/SET_FRAME_INDEX';

export const setHotelFrameIndex = (index) => ({
  type: HOTEL_SET_FRAME_INDEX,
  payload: Number(index) || 0,
});
