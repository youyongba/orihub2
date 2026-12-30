/**
 * @file actions/spaces/exhibition.js
 * @description 品牌空间·STAN影展 actions。
 */

export const EXHIBITION_SET_TICKET_OPEN = 'spacesExhibition/SET_TICKET_OPEN';

export const setExhibitionTicketOpen = (open) => ({
  type: EXHIBITION_SET_TICKET_OPEN,
  payload: Boolean(open),
});
