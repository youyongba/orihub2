/**
 * @file actions/spaces/workshop.js
 * @description 品牌空间·创享工坊（涂鸦替换）actions。
 */

export const WORKSHOP_SET_DOODLE = 'spacesWorkshop/SET_DOODLE';
export const WORKSHOP_SET_SHIRT_COLOR = 'spacesWorkshop/SET_SHIRT_COLOR';

export const setWorkshopDoodle = (doodleId) => ({
  type: WORKSHOP_SET_DOODLE,
  payload: doodleId || 'smile',
});

export const setWorkshopShirtColor = (color) => ({
  type: WORKSHOP_SET_SHIRT_COLOR,
  payload: color || 'white',
});
