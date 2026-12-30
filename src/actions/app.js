/**
 * @file actions/app.js
 * @description 全局共享 UI 与活动进度动作（金币、授权、任务完成度、红包雨、好友邀请、企微、通知队列）。
 */

export const APP_SET_THEME = 'app/SET_THEME';
export const APP_TOGGLE_THEME = 'app/TOGGLE_THEME';
export const APP_SET_SIDEBAR_OPEN = 'app/SET_SIDEBAR_OPEN';
export const APP_MARK_HYDRATED = 'app/MARK_HYDRATED';
export const APP_PUSH_NOTIFICATION = 'app/PUSH_NOTIFICATION';
export const APP_DISMISS_NOTIFICATION = 'app/DISMISS_NOTIFICATION';
export const APP_CLEAR_NOTIFICATIONS = 'app/CLEAR_NOTIFICATIONS';

export const APP_HYDRATE_PROGRESS = 'app/HYDRATE_PROGRESS';
export const APP_SET_AUTH = 'app/SET_AUTH';
export const APP_SELECT_SCENE = 'app/SELECT_SCENE';
export const APP_ADD_COINS = 'app/ADD_COINS';
export const APP_COMPLETE_GAME = 'app/COMPLETE_GAME';
export const APP_COMPLETE_SPACE = 'app/COMPLETE_SPACE';
export const APP_CLAIM_COIN_RAIN = 'app/CLAIM_COIN_RAIN';
export const APP_CLAIM_GAME_BUNDLE = 'app/CLAIM_GAME_BUNDLE';
export const APP_ADD_INVITED_FRIEND = 'app/ADD_INVITED_FRIEND';
export const APP_COMPLETE_WECOM = 'app/COMPLETE_WECOM';
export const APP_RESET_PROGRESS = 'app/RESET_PROGRESS';

export const setTheme = (theme) => ({
  type: APP_SET_THEME,
  payload: theme === 'dark' ? 'dark' : 'light',
});

export const toggleTheme = () => ({
  type: APP_TOGGLE_THEME,
});

export const setSidebarOpen = (open) => ({
  type: APP_SET_SIDEBAR_OPEN,
  payload: Boolean(open),
});

export const markHydrated = ({ hydrated, route }) => ({
  type: APP_MARK_HYDRATED,
  payload: { hydrated: Boolean(hydrated), route: route || null },
});

export const pushNotification = ({ id, title, message, tone } = {}) => ({
  type: APP_PUSH_NOTIFICATION,
  payload: {
    id: id || `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: title || '操作已完成',
    message: message || '',
    tone: tone || 'info',
    createdAt: new Date().toISOString(),
  },
});

export const dismissNotification = (id) => ({
  type: APP_DISMISS_NOTIFICATION,
  payload: id,
});

export const clearNotifications = () => ({
  type: APP_CLEAR_NOTIFICATIONS,
});

export const hydrateProgress = (snapshot) => ({
  type: APP_HYDRATE_PROGRESS,
  payload: snapshot,
});

export const setAuth = ({ isAuthorized, memberName = 'adiclub 会员' }) => ({
  type: APP_SET_AUTH,
  payload: { isAuthorized: Boolean(isAuthorized), memberName },
});

export const selectScene = (sceneId) => ({
  type: APP_SELECT_SCENE,
  payload: sceneId || null,
});

export const addCoins = (amount) => ({
  type: APP_ADD_COINS,
  payload: Number(amount) || 0,
});

export const completeGame = ({ gameId, reward = 10 }) => ({
  type: APP_COMPLETE_GAME,
  payload: { gameId, reward: Number(reward) || 0 },
});

export const completeSpace = ({ spaceId, reward = 5 }) => ({
  type: APP_COMPLETE_SPACE,
  payload: { spaceId, reward: Number(reward) || 0 },
});

export const claimCoinRain = (reward = 5) => ({
  type: APP_CLAIM_COIN_RAIN,
  payload: Number(reward) || 5,
});

export const claimGameBundle = (reward = 5) => ({
  type: APP_CLAIM_GAME_BUNDLE,
  payload: Number(reward) || 5,
});

export const addInvitedFriend = ({ name, reward = 5 }) => ({
  type: APP_ADD_INVITED_FRIEND,
  payload: {
    id: `f-${Date.now()}`,
    name: name || '新朋友',
    initial: (name || '友').slice(0, 1).toUpperCase(),
    reward: Number(reward) || 5,
    time: '刚刚',
  },
});

export const completeWecom = (reward = 3) => ({
  type: APP_COMPLETE_WECOM,
  payload: Number(reward) || 3,
});

export const resetProgress = () => ({
  type: APP_RESET_PROGRESS,
});
