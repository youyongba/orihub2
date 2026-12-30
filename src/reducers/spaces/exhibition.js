/**
 * @file reducers/spaces/exhibition.js
 * @description 品牌空间·STAN影展 reducer。
 */

import { EXHIBITION_SET_TICKET_OPEN } from '../../actions/spaces/exhibition.js';

export const initialExhibitionState = {
  ticketOpen: false,
};

export default function exhibitionReducer(state = initialExhibitionState, action) {
  switch (action.type) {
    case EXHIBITION_SET_TICKET_OPEN:
      return { ...state, ticketOpen: action.payload };
    default:
      return state;
  }
}
