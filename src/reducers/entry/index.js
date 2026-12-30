/**
 * @file reducers/entry/index.js
 * @description 小程序入口页 reducer。
 */

import { ENTRY_MARK_ENTERED, ENTRY_SET_SEARCH } from '../../actions/entry/index.js';

export const initialEntryState = {
  searchQuery: '',
  enteredCount: 0,
};

export default function entryReducer(state = initialEntryState, action) {
  switch (action.type) {
    case ENTRY_SET_SEARCH:
      return { ...state, searchQuery: String(action.payload || '') };
    case ENTRY_MARK_ENTERED:
      return { ...state, enteredCount: state.enteredCount + 1 };
    default:
      return state;
  }
}
