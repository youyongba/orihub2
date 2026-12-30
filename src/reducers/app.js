/**
 * @file reducers/app.js
 * @description 全局 UI 与 ORI HUB 活动进度 reducer（与 actions/app.js 对应）。
 */

import {
  APP_ADD_COINS,
  APP_ADD_INVITED_FRIEND,
  APP_CLAIM_COIN_RAIN,
  APP_CLAIM_GAME_BUNDLE,
  APP_CLEAR_NOTIFICATIONS,
  APP_COMPLETE_GAME,
  APP_COMPLETE_SPACE,
  APP_COMPLETE_WECOM,
  APP_DISMISS_NOTIFICATION,
  APP_HYDRATE_PROGRESS,
  APP_MARK_HYDRATED,
  APP_PUSH_NOTIFICATION,
  APP_RESET_PROGRESS,
  APP_SELECT_SCENE,
  APP_SET_AUTH,
  APP_SET_SIDEBAR_OPEN,
  APP_SET_THEME,
  APP_TOGGLE_THEME,
} from '../actions/app.js';
import { INITIAL_INVITED_FRIENDS } from '../data/oriHubData.js';

export const initialAppState = {
  theme: 'light',
  sidebarOpen: false,
  hydratedFromSsg: false,
  lastHydratedRoute: null,
  notifications: [],
  // ORI HUB 全局活动数据
  coins: 30,
  isAuthorized: true,
  memberName: 'adiclub 会员',
  selectedScene: null,
  completedGames: [],
  completedSpaces: [],
  coinRainClaimedToday: false,
  gameBundleClaimed: false,
  wecomAdded: false,
  invitedFriends: INITIAL_INVITED_FRIENDS,
};

export default function appReducer(state = initialAppState, action) {
  switch (action.type) {
    case APP_SET_THEME:
      return { ...state, theme: action.payload === 'dark' ? 'dark' : 'light' };
    case APP_TOGGLE_THEME:
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case APP_SET_SIDEBAR_OPEN:
      return { ...state, sidebarOpen: Boolean(action.payload) };
    case APP_MARK_HYDRATED:
      return {
        ...state,
        hydratedFromSsg: Boolean(action.payload?.hydrated),
        lastHydratedRoute: action.payload?.route || null,
      };
    case APP_PUSH_NOTIFICATION:
      return {
        ...state,
        notifications: [action.payload, ...state.notifications].slice(0, 3),
      };
    case APP_DISMISS_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter((item) => item.id !== action.payload),
      };
    case APP_CLEAR_NOTIFICATIONS:
      return { ...state, notifications: [] };

    case APP_HYDRATE_PROGRESS: {
      const snap = action.payload;
      if (!snap || typeof snap !== 'object') return state;
      return {
        ...state,
        coins: typeof snap.coins === 'number' ? snap.coins : state.coins,
        isAuthorized: typeof snap.isAuthorized === 'boolean' ? snap.isAuthorized : state.isAuthorized,
        memberName: snap.memberName || state.memberName,
        completedGames: Array.isArray(snap.completedGames) ? snap.completedGames : state.completedGames,
        completedSpaces: Array.isArray(snap.completedSpaces) ? snap.completedSpaces : state.completedSpaces,
        coinRainClaimedToday: Boolean(snap.coinRainClaimedToday),
        gameBundleClaimed: Boolean(snap.gameBundleClaimed),
        wecomAdded: Boolean(snap.wecomAdded),
        invitedFriends: Array.isArray(snap.invitedFriends) ? snap.invitedFriends : state.invitedFriends,
      };
    }

    case APP_SET_AUTH:
      return {
        ...state,
        isAuthorized: Boolean(action.payload?.isAuthorized),
        memberName: action.payload?.memberName || state.memberName,
      };

    case APP_SELECT_SCENE:
      return { ...state, selectedScene: action.payload || null };

    case APP_ADD_COINS:
      return { ...state, coins: Math.max(0, state.coins + (action.payload || 0)) };

    case APP_COMPLETE_GAME: {
      const { gameId, reward } = action.payload || {};
      if (!gameId) return state;
      const alreadyDone = state.completedGames.includes(gameId);
      if (alreadyDone) return state;
      return {
        ...state,
        completedGames: [...state.completedGames, gameId],
        coins: state.coins + (reward || 0),
      };
    }

    case APP_COMPLETE_SPACE: {
      const { spaceId, reward } = action.payload || {};
      if (!spaceId) return state;
      const alreadyDone = state.completedSpaces.includes(spaceId);
      if (alreadyDone) return state;
      return {
        ...state,
        completedSpaces: [...state.completedSpaces, spaceId],
        coins: state.coins + (reward || 0),
      };
    }

    case APP_CLAIM_COIN_RAIN:
      if (state.coinRainClaimedToday) return state;
      return {
        ...state,
        coinRainClaimedToday: true,
        coins: state.coins + (action.payload || 5),
      };

    case APP_CLAIM_GAME_BUNDLE:
      if (state.gameBundleClaimed || state.completedGames.length < 5) return state;
      return {
        ...state,
        gameBundleClaimed: true,
        coins: state.coins + (action.payload || 5),
      };

    case APP_ADD_INVITED_FRIEND: {
      const friend = action.payload;
      if (!friend) return state;
      return {
        ...state,
        invitedFriends: [friend, ...state.invitedFriends],
        coins: state.coins + (friend.reward || 5),
      };
    }

    case APP_COMPLETE_WECOM:
      if (state.wecomAdded) return state;
      return {
        ...state,
        wecomAdded: true,
        coins: state.coins + (action.payload || 3),
      };

    case APP_RESET_PROGRESS:
      return {
        ...initialAppState,
        theme: state.theme,
        hydratedFromSsg: state.hydratedFromSsg,
        lastHydratedRoute: state.lastHydratedRoute,
      };

    default:
      return state;
  }
}
