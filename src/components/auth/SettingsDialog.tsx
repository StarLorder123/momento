"use client";

import { X } from "lucide-react";

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function SettingsDialog({ open, onClose }: SettingsDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
        >
          <X size={18} />
        </button>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">设置</h2>
          <p className="mt-1 text-sm text-gray-500">管理你的账户偏好</p>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-700">账户</p>
            <p className="mt-1 text-xs text-gray-400">登录以同步你的数据</p>
          </div>

          <div className="rounded-xl border border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-700">主题</p>
            <p className="mt-1 text-xs text-gray-400">自定义应用外观</p>
          </div>

          <div className="rounded-xl border border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-700">数据管理</p>
            <p className="mt-1 text-xs text-gray-400">导入、导出或删除你的数据</p>
          </div>
        </div>
      </div>
    </div>
  );
}
