import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';
import AppLayout from './components/layout/AppLayout';
import Home from './pages/Home';
import { useRecordsStore } from './store/records';
import './index.css';

/**
 * 应用根组件
 * - 包裹 BrowserRouter
 * - 首次渲染时从 localStorage 恢复 store 数据
 */
function Root() {
  // 从 store 获取 hydrate 方法
  const hydrateFromStorage = useRecordsStore((s) => s.hydrateFromStorage);

  // 首次渲染时执行一次数据恢复
  useEffect(() => {
    hydrateFromStorage();
  }, [hydrateFromStorage]);

  return (
    <Router>
      <Routes>
        {/* 使用 AppLayout 作为布局，包裹子路由 */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route
            path="/log"
            element={
              <div className="animate-fade-in-up">
                <h2 className="text-2xl font-serif font-semibold mb-4">
                  噪音日志
                </h2>
                <p className="text-slate-500">页面开发中...</p>
              </div>
            }
          />
          <Route
            path="/export"
            element={
              <div className="animate-fade-in-up">
                <h2 className="text-2xl font-serif font-semibold mb-4">
                  汇总导出
                </h2>
                <p className="text-slate-500">页面开发中...</p>
              </div>
            }
          />
          {/* 兼容旧的 /other 路由 */}
          <Route
            path="/other"
            element={
              <div className="animate-fade-in-up">
                <h2 className="text-2xl font-serif font-semibold mb-4">
                  Other Page
                </h2>
                <p className="text-slate-500">Coming Soon</p>
              </div>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

// 挂载到 DOM
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
