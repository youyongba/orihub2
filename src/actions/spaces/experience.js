/**
 * @file actions/spaces/experience.js
 * @description 品牌空间·最佳体验（线下预约）actions。
 */

export const EXPERIENCE_BOOK_EVENT = 'spacesExperience/BOOK_EVENT';
export const EXPERIENCE_SELECT_SLOT = 'spacesExperience/SELECT_SLOT';

export const selectExperienceSlot = ({ eventId, slot }) => ({
  type: EXPERIENCE_SELECT_SLOT,
  payload: { eventId, slot },
});

export const bookExperienceEvent = (eventId) => ({
  type: EXPERIENCE_BOOK_EVENT,
  payload: eventId,
});
