/**
 * @file reducers/spaces/workshop.js
 * @description 品牌空间·创享工坊 reducer。
 */

import {
  WORKSHOP_SET_DOODLE,
  WORKSHOP_SET_SHIRT_COLOR,
} from '../../actions/spaces/workshop.js';

export const initialWorkshopState = {
  selectedDoodleId: 'smile',
  shirtColor: 'white',
};

export default function workshopReducer(state = initialWorkshopState, action) {
  switch (action.type) {
    case WORKSHOP_SET_DOODLE:
      return { ...state, selectedDoodleId: action.payload };
    case WORKSHOP_SET_SHIRT_COLOR:
      return { ...state, shirtColor: action.payload };
    default:
      return state;
  }
}
