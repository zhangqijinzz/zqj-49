import * as React from 'react';
import { useRecordsStore } from '../../store/records';
import Modal, { type ModalProps } from '../ui/Modal';
import Button from '../ui/Button';

/**
 * RecordFormModal 新增/编辑噪音记录表单弹窗
 * 目前为简化占位版本，后续可接入完整表单逻辑
 */
export const RecordFormModal: React.FC<Partial<ModalProps>> = (props) => {
  // 从 Store 获取状态和操作
  const isOpen = useRecordsStore((s) => s.isFormOpen);
  const closeForm = useRecordsStore((s) => s.closeForm);
  const addRecord = useRecordsStore((s) => s.addRecord);

  /** 快速保存一条示例记录（占位实现） */
  const handleQuickSave = () => {
    addRecord({
      decibels: 55,
      category: '日常',
      note: '快速记录',
    });
  };

  return (
    <Modal
      open={isOpen}
      onClose={closeForm}
      title="新增噪音记录"
      subtitle="记录当前的噪音环境情况"
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={closeForm}>
            取消
          </Button>
          <Button variant="secondary" onClick={handleQuickSave}>
            快速记录
          </Button>
          <Button variant="primary" onClick={closeForm}>
            保存记录
          </Button>
        </>
      }
      {...props}
    >
      {/* 占位内容 - 后续可接入完整表单字段 */}
      <div className="space-y-4">
        <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center">
          <div className="text-sm text-slate-400 mb-1">📝</div>
          <p className="text-sm font-medium text-slate-600">
            表单区域（占位）
          </p>
          <p className="text-xs text-slate-400 mt-1">
            分贝值 / 类型 / 位置 / 备注 等字段待后续实现
          </p>
        </div>
      </div>
    </Modal>
  );
};

RecordFormModal.displayName = 'RecordFormModal';

export default RecordFormModal;
