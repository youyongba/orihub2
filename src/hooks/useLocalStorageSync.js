/**
 * @file useLocalStorageSync.js
 * @description 客户端挂载后恢复并持久化主题与 ORI HUB 活动进度至 localStorage。
 */

import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hydrateProgress, setTheme } from '../actions/app.js';
import { selectTheme } from '../selectors.js';
import { STORAGE_KEYS, safeReadStorage, safeWriteStorage } from '../services/storage.js';

export function useLocalStorageSync() {
  const dispatch = useDispatch();
  const initializedRef = useRef(false);
  const theme = useSelector(selectTheme);
  const appState = useSelector((state) => state.app);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const savedTheme = safeReadStorage(STORAGE_KEYS.THEME, null);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      dispatch(setTheme(savedTheme));
    }

    const savedState = safeReadStorage(STORAGE_KEYS.STATE, null);
    if (savedState && typeof savedState === 'object') {
      dispatch(hydrateProgress(savedState));
    }
  }, [dispatch]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    if (initializedRef.current) {
      safeWriteStorage(STORAGE_KEYS.THEME, theme);
    }
  }, [theme]);

  useEffect(() => {
    if (!initializedRef.current) return;
    safeWriteStorage(STORAGE_KEYS.STATE, {
      coins: appState.coins,
      isAuthorized: appState.isAuthorized,
      memberName: appState.memberName,
      completedGames: appState.completedGames,
      completedSpaces: appState.completedSpaces,
      coinRainClaimedToday: appState.coinRainClaimedToday,
      gameBundleClaimed: appState.gameBundleClaimed,
      wecomAdded: appState.wecomAdded,
      invitedFriends: appState.invitedFriends,
    });
  }, [
    appState.coins,
    appState.isAuthorized,
    appState.memberName,
    appState.completedGames,
    appState.completedSpaces,
    appState.coinRainClaimedToday,
    appState.gameBundleClaimed,
    appState.wecomAdded,
    appState.invitedFriends,
  ]);
}
