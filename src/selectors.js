/**
 * @file selectors.js
 * @description 记忆化 Redux 选择器。
 */

import { createSelector } from '@reduxjs/toolkit';
import { BRAND_SPACES, GAMES } from './data/oriHubData.js';

export const selectTheme = (state) => state.app.theme;
export const selectSidebarOpen = (state) => state.app.sidebarOpen;
export const selectNotifications = (state) => state.app.notifications;
export const selectCoins = (state) => state.app.coins;
export const selectIsAuthorized = (state) => state.app.isAuthorized;
export const selectMemberName = (state) => state.app.memberName;
export const selectSelectedScene = (state) => state.app.selectedScene;
export const selectCompletedGames = (state) => state.app.completedGames;
export const selectCompletedSpaces = (state) => state.app.completedSpaces;
export const selectCoinRainClaimedToday = (state) => state.app.coinRainClaimedToday;
export const selectGameBundleClaimed = (state) => state.app.gameBundleClaimed;
export const selectWecomAdded = (state) => state.app.wecomAdded;
export const selectInvitedFriends = (state) => state.app.invitedFriends;

export const selectProgressSummary = createSelector(
  [
    selectCompletedGames,
    selectCompletedSpaces,
    selectIsAuthorized,
    selectWecomAdded,
    selectCoinRainClaimedToday,
    selectInvitedFriends,
    selectCoins,
  ],
  (
    completedGames,
    completedSpaces,
    isAuthorized,
    wecomAdded,
    coinRainClaimedToday,
    invitedFriends,
    coins
  ) => ({
    gamesDone: completedGames.length,
    gamesTotal: GAMES.length,
    spacesDone: completedSpaces.length,
    spacesTotal: BRAND_SPACES.length,
    isAuthorized,
    wecomAdded,
    coinRainClaimedToday,
    inviteCount: invitedFriends.length,
    coins,
    totalTasks: 1 + GAMES.length + BRAND_SPACES.length + 2,
    completedTasks:
      (isAuthorized ? 1 : 0) +
      completedGames.length +
      completedSpaces.length +
      (coinRainClaimedToday ? 1 : 0) +
      (wecomAdded ? 1 : 0),
  })
);
