/**
 * @file actions/entry/index.js
 * @description 小程序入口页 actions（与 pages/entry/index.jsx 对应）。
 */

export const ENTRY_SET_SEARCH = 'entry/SET_SEARCH';
export const ENTRY_MARK_ENTERED = 'entry/MARK_ENTERED';

export const setEntrySearch = (query) => ({
  type: ENTRY_SET_SEARCH,
  payload: query,
});

export const markEntryEntered = () => ({
  type: ENTRY_MARK_ENTERED,
});
