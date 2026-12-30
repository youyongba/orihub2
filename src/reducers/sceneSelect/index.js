/**
 * @file reducers/sceneSelect/index.js
 * @description 选择场景页 reducer。
 */

import { SCENE_SET_HIGHLIGHT } from '../../actions/sceneSelect/index.js';

export const initialSceneSelectState = {
  highlightedSceneId: 'tennis',
};

export default function sceneSelectReducer(state = initialSceneSelectState, action) {
  switch (action.type) {
    case SCENE_SET_HIGHLIGHT:
      return { ...state, highlightedSceneId: action.payload };
    default:
      return state;
  }
}
