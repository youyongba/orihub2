/**
 * @file scaffold.test.mjs
 * @description 使用 Node 内置 node:test 验证 1:1 目录结构对应关系、路由工具与 ORI HUB 核心 actions/reducers。
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  canHydrateRoute,
  getPrerenderPaths,
  matchRouteMeta,
  normalizePath,
} from '../src/utils/routeUtils.js';
import { serializeStateForHtml } from '../src/utils/formatters.js';
import { ROUTE_META } from '../src/routes.meta.js';
import { BRAND_SPACES, GAMES } from '../src/data/oriHubData.js';

import appReducer, { initialAppState } from '../src/reducers/app.js';
import {
  claimCoinRain,
  claimGameBundle,
  completeGame,
  completeSpace,
  completeWecom,
  dismissNotification,
  pushNotification,
  setTheme,
  toggleTheme,
} from '../src/actions/app.js';
import authReducer, { initialAuthState } from '../src/reducers/auth/index.js';
import { toggleAgreement } from '../src/actions/auth/index.js';
import hotelReducer, { initialHotelState } from '../src/reducers/spaces/hotel.js';
import { setHotelFrameIndex } from '../src/actions/spaces/hotel.js';
import workshopReducer, { initialWorkshopState } from '../src/reducers/spaces/workshop.js';
import { setWorkshopDoodle } from '../src/actions/spaces/workshop.js';
import gameDetailReducer, { initialGameDetailState } from '../src/reducers/games/detail.js';
import { setGameResult } from '../src/actions/games/detail.js';

function collectRelativeFiles(dir, baseDir = dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectRelativeFiles(full, baseDir);
    return [path.relative(baseDir, full).replace(/\.jsx?$/, '')];
  });
}

test('pages, actions, and reducers maintain strict 1:1 path and name mapping', () => {
  const pages = collectRelativeFiles('src/pages').sort();
  const actions = collectRelativeFiles('src/actions')
    .filter((name) => name !== 'app')
    .sort();
  const reducers = collectRelativeFiles('src/reducers')
    .filter((name) => name !== 'app' && name !== 'index')
    .sort();

  assert.equal(pages.length, 19);
  assert.deepEqual(actions, pages);
  assert.deepEqual(reducers, pages);
});

test('normalizePath strips trailing slashes and query strings', () => {
  assert.equal(normalizePath('/'), '/');
  assert.equal(normalizePath('/games/'), '/games');
  assert.equal(normalizePath('/tasks?group=game'), '/tasks');
  assert.equal(normalizePath('spaces/hotel/'), '/spaces/hotel');
});

test('getPrerenderPaths returns concrete SSG routes only', () => {
  const paths = getPrerenderPaths(ROUTE_META);
  assert.ok(paths.includes('/'));
  assert.ok(paths.includes('/entry'));
  assert.ok(paths.includes('/games'));
  assert.ok(paths.includes('/spaces/exhibition'));
  assert.ok(!paths.includes('/games/:gameId'));
  assert.ok(!paths.includes('/tasks'));
});

test('canHydrateRoute prevents hydration mismatch on SPA fallback', () => {
  assert.equal(canHydrateRoute({ hasChildNodes: true, ssrRoute: '/', currentPathname: '/' }), true);
  assert.equal(canHydrateRoute({ hasChildNodes: true, ssrRoute: '/', currentPathname: '/tasks' }), false);
});

test('matchRouteMeta resolves exact and dynamic game routes', () => {
  assert.equal(matchRouteMeta('/tasks', ROUTE_META)?.renderMode, 'CSR');
  assert.equal(matchRouteMeta('/games/tennis', ROUTE_META)?.renderMode, 'CSR');
  assert.equal(matchRouteMeta('/spaces/workshop', ROUTE_META)?.renderMode, 'SSG');
  assert.equal(matchRouteMeta('/does-not-exist', ROUTE_META), null);
});

test('campaign data contains 5 games and 6 brand spaces', () => {
  assert.equal(GAMES.length, 5);
  assert.equal(BRAND_SPACES.length, 6);
});

test('serializeStateForHtml escapes script-breaking characters', () => {
  const raw = serializeStateForHtml({ text: '</script>&<>' });
  assert.ok(!raw.includes('</script>'));
});

test('ORI HUB global app reducer handles coins, games, spaces, rain, bundle, and wecom', () => {
  let state = appReducer(initialAppState, setTheme('dark'));
  assert.equal(state.theme, 'dark');
  state = appReducer(state, toggleTheme());
  assert.equal(state.theme, 'light');

  state = appReducer(state, pushNotification({ id: 'n1', title: 'Hello' }));
  assert.equal(state.notifications.length, 1);
  state = appReducer(state, dismissNotification('n1'));
  assert.equal(state.notifications.length, 0);

  const startCoins = state.coins;
  state = appReducer(state, completeGame({ gameId: 'tennis', reward: 10 }));
  assert.equal(state.coins, startCoins + 10);
  // 重复通关不重复发币
  state = appReducer(state, completeGame({ gameId: 'tennis', reward: 10 }));
  assert.equal(state.coins, startCoins + 10);

  state = appReducer(state, completeGame({ gameId: 'skate', reward: 10 }));
  state = appReducer(state, completeGame({ gameId: 'art-puzzle', reward: 10 }));
  state = appReducer(state, completeGame({ gameId: 'look-match', reward: 10 }));
  state = appReducer(state, completeGame({ gameId: 'memory', reward: 10 }));
  state = appReducer(state, claimGameBundle(5));
  assert.equal(state.gameBundleClaimed, true);

  state = appReducer(state, completeSpace({ spaceId: 'exhibition', reward: 5 }));
  assert.ok(state.completedSpaces.includes('exhibition'));

  state = appReducer(state, claimCoinRain(5));
  assert.equal(state.coinRainClaimedToday, true);

  state = appReducer(state, completeWecom(3));
  assert.equal(state.wecomAdded, true);
  assert.equal(state.coins, startCoins + 50 + 5 + 5 + 5 + 3);
});

test('page-level 1:1 reducers update state cleanly', () => {
  const auth = authReducer(initialAuthState, toggleAgreement('sensitive'));
  assert.equal(auth.agreements.sensitive, true);

  const hotel = hotelReducer(initialHotelState, setHotelFrameIndex(2));
  assert.equal(hotel.frameIndex, 2);

  const workshop = workshopReducer(initialWorkshopState, setWorkshopDoodle('court'));
  assert.equal(workshop.selectedDoodleId, 'court');

  const detail = gameDetailReducer(
    initialGameDetailState,
    setGameResult({ outcome: 'first_clear', score: 80, rewardCoins: 10 })
  );
  assert.equal(detail.phase, 'result');
  assert.equal(detail.outcome, 'first_clear');
  assert.equal(detail.rewardCoins, 10);
});
