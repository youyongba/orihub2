/**
 * @file storage.js
 * @description SSR / SSG 安全的 localStorage 封装适配器。
 */

export const STORAGE_KEYS = {
  STATE: 'orihub_state_v1',
  THEME: 'orihub_theme_v1',
};

function isBrowserStorageAvailable() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function safeReadStorage(key, fallback = null) {
  if (!isBrowserStorageAvailable()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function safeWriteStorage(key, value) {
  if (!isBrowserStorageAvailable()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function safeRemoveStorage(key) {
  if (!isBrowserStorageAvailable()) return false;
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
