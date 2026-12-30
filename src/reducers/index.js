/**
 * @file reducers/index.js
 * @description 聚合全局 app reducer 与所有和 pages/ 严格一一对应的页面级 reducer。
 */

import { combineReducers } from '@reduxjs/toolkit';
import app from './app.js';
import entry from './entry/index.js';
import loading from './loading/index.js';
import auth from './auth/index.js';
import sceneSelect from './sceneSelect/index.js';
import home from './home/index.js';
import games from './games/index.js';
import gameDetail from './games/detail.js';
import spaces from './spaces/index.js';
import spaceExhibition from './spaces/exhibition.js';
import spaceCenter from './spaces/center.js';
import spaceHotel from './spaces/hotel.js';
import spaceWorkshop from './spaces/workshop.js';
import spaceExperience from './spaces/experience.js';
import spacePartnership from './spaces/partnership.js';
import tasks from './tasks/index.js';
import invite from './invite/index.js';
import inviteLanding from './invite/landing.js';
import wecom from './wecom/index.js';
import notFound from './notFound/index.js';

export const rootReducer = combineReducers({
  app,
  entry,
  loading,
  auth,
  sceneSelect,
  home,
  games,
  gameDetail,
  spaces,
  spaceExhibition,
  spaceCenter,
  spaceHotel,
  spaceWorkshop,
  spaceExperience,
  spacePartnership,
  tasks,
  invite,
  inviteLanding,
  wecom,
  notFound,
});

export default rootReducer;
