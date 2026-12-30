/**
 * @file reducers/spaces/index.js
 * @description 品牌空间总览 reducer。
 */

import { SPACES_SET_ACTIVE } from '../../actions/spaces/index.js';

export const initialSpacesState = {
  activeSpaceId: null,
};

export default function spacesReducer(state = initialSpacesState, action) {
  switch (action.type) {
    case SPACES_SET_ACTIVE:
      return { ...state, activeSpaceId: action.payload };
    default:
      return state;
  }
}
