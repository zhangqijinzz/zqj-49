import * as React from 'react';
import { Outlet } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { useRecordsStore } from '../../store/records';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import RecordFormModal from '../record/RecordFormModal';

/** AppLayout 组件属性接口 */
export interface AppLayoutProps {
  /** 自定义类名 */
  className?: string;
}

/**
 * AppLayout 应用主布局容器
 *
 * 桌面端布局结构：
 * ┌──────────┬────────────────────────────┐
 * │          │  Topbar (h-16, sticky)     │
 * │ Sidebar  ├────────────────────────────┤
 * │ (w-60)   │                            │
 * │ fixed    │      Main Content          │
 * │          │  (p-6 md:p-8, max-w-7xl)   │
 * │          │                            │
 * └──────────┴────────────────────────────┘
 *
 * 移动端布局结构：
 * ┌────────────────────────────────────┐
 * │  Topbar (h-16, sticky)             │
 * ├────────────────────────────────────┤
 * │                                    │
 * │      Main Content                  │
 * │  (p-4, pb-20 预留底部 Tab)         │
 * │                                    │
 * ├────────────────────────────────────┤
 * │  Bottom Tab Bar (h-16, fixed)      │
 * └────────────────────────────────────┘
 */
export const AppLayout: React.FC<AppLayoutProps> = ({ className }) => {
  // 从 Store 中获取打开新增表单的方法
  const openNewForm = useRecordsStore((s) => s.openNewForm);

  return (
    <div className={cn('min-h-screen bg-cream/50', className)}>
      {/* ========== 左侧导航栏（桌面端） / 底部 Tab（移动端） ========== */}
      <Sidebar onNewRecord={openNewForm} />

      {/* ========== 右侧主内容区 ========== */}
      <div className="md:pl-60 min-h-screen flex flex-col">
        {/* 顶部工具栏 */}
        <Topbar onNewRecord={openNewForm} />

        {/* 页面内容区 - 通过 Outlet 渲染子路由 */}
        <main className="flex-1">
          <div
            className={cn(
              // 内边距
              'p-4 md:p-8',
              // 移动端预留底部 Tab 高度
              'pb-24 md:pb-8',
              // 最大宽度 + 居中
              'max-w-7xl mx-auto w-full',
            )}
          >
            <Outlet />
          </div>
        </main>
      </div>

      {/* ========== 全局：新增记录表单弹窗 ========== */}
      <RecordFormModal />
    </div>
  );
};

AppLayout.displayName = 'AppLayout';

export default AppLayout;
