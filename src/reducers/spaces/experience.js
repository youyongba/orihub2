/**
 * @file reducers/spaces/experience.js
 * @description 品牌空间·最佳体验 reducer。
 */

import {
  EXPERIENCE_BOOK_EVENT,
  EXPERIENCE_SELECT_SLOT,
} from '../../actions/spaces/experience.js';

export const initialExperienceState = {
  bookedEventIds: [],
  selectedSlots: {
    roadshow: '14:00–16:00',
    'stan-event': '19:00–21:00',
  },
};

export default function experienceReducer(state = initialExperienceState, action) {
  switch (action.type) {
    case EXPERIENCE_SELECT_SLOT:
      return {
        ...state,
        selectedSlots: {
          ...state.selectedSlots,
          [action.payload.eventId]: action.payload.slot,
        },
      };
    case EXPERIENCE_BOOK_EVENT:
      if (state.bookedEventIds.includes(action.payload)) return state;
      return {
        ...state,
        bookedEventIds: [...state.bookedEventIds, action.payload],
      };
    default:
      return state;
  }
}
