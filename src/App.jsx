/**
 * @file App.jsx
 * @description 根组件：装配 Redux Provider、全部 1:1 解耦路由与全局通知容器。
 */

import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { Route, Routes } from 'react-router';
import { ActionTrackerContext } from './ActionTrackerContext.js';
import { useLocalStorageSync } from './hooks/useLocalStorageSync.js';
import MainLayout from './components/layout/MainLayout.jsx';
import WorkspaceLayout from './components/layout/WorkspaceLayout.jsx';
import RouteMetaHead from './components/common/RouteMetaHead.jsx';
import ToastContainer from './components/common/ToastContainer.jsx';

// ① 登录流程
import EntryPage from './pages/entry/index.jsx';
import LoadingPage from './pages/loading/index.jsx';
import AuthPage from './pages/auth/index.jsx';
import SceneSelectPage from './pages/sceneSelect/index.jsx';

// ② 地图链路
import HomePage from './pages/home/index.jsx';

// ③ 游戏互动
import GamesPage from './pages/games/index.jsx';
import GameDetailPage from './pages/games/detail.jsx';

// ④ 品牌空间
import SpacesIndexPage from './pages/spaces/index.jsx';
import ExhibitionSpacePage from './pages/spaces/exhibition.jsx';
import CenterSpacePage from './pages/spaces/center.jsx';
import HotelSpacePage from './pages/spaces/hotel.jsx';
import WorkshopSpacePage from './pages/spaces/workshop.jsx';
import ExperienceSpacePage from './pages/spaces/experience.jsx';
import PartnershipSpacePage from './pages/spaces/partnership.jsx';

// ⑤ 任务列表与裂变
import TasksPage from './pages/tasks/index.jsx';
import InvitePage from './pages/invite/index.jsx';
import InviteLandingPage from './pages/invite/landing.jsx';
import WecomPage from './pages/wecom/index.jsx';

import NotFoundPage from './pages/notFound/index.jsx';

function ClientEffects({ children }) {
  useLocalStorageSync();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []);

  return children;
}

export default function App({ store, actionTracker = null }) {
  return (
    <Provider store={store}>
      <ActionTrackerContext.Provider value={actionTracker}>
        <ClientEffects>
          <RouteMetaHead />
          <Routes>
            {/* 主导航壳：地图 / 游戏大厅 / 品牌空间总览 / 任务中心 / 好友邀请 */}
            <Route element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="/games" element={<GamesPage />} />
              <Route path="/spaces" element={<SpacesIndexPage />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/invite" element={<InvitePage />} />
            </Route>

            {/* 沉浸式全屏流程 */}
            <Route element={<WorkspaceLayout />}>
              <Route path="/entry" element={<EntryPage />} />
              <Route path="/loading" element={<LoadingPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/scene-select" element={<SceneSelectPage />} />

              <Route path="/games/:gameId" element={<GameDetailPage />} />

              <Route path="/spaces/exhibition" element={<ExhibitionSpacePage />} />
              <Route path="/spaces/center" element={<CenterSpacePage />} />
              <Route path="/spaces/hotel" element={<HotelSpacePage />} />
              <Route path="/spaces/workshop" element={<WorkshopSpacePage />} />
              <Route path="/spaces/experience" element={<ExperienceSpacePage />} />
              <Route path="/spaces/partnership" element={<PartnershipSpacePage />} />

              <Route path="/invite/landing" element={<InviteLandingPage />} />
              <Route path="/wecom" element={<WecomPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <ToastContainer />
        </ClientEffects>
      </ActionTrackerContext.Provider>
    </Provider>
  );
}
