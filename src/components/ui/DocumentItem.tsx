"use client";

import { Trash2 } from "lucide-react";

interface Document {
  id: string;
  title: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

interface DocumentItemProps {
  document: Document;
  isActive: boolean;
  onClick: () => void;
  onDelete: () => void;
}

function relativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = now.getTime() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}分钟前`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}小时前`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}天前`;
  return date.toLocaleDateString("zh-CN");
}

export default function DocumentItem({ document, isActive, onClick, onDelete }: DocumentItemProps) {
  return (
    <div
      className={`group flex items-center gap-2 px-3 py-2.5 cursor-pointer transition-colors border-l-2 ${
        isActive
          ? "bg-blue-50 border-blue-500"
          : "border-transparent hover:bg-gray-50"
      }`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate text-gray-800">
          {document.title}
        </p>
        <p className="text-xs text-gray-400 mt-0.5">
          {relativeTime(document.updatedAt)}
        </p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-100 hover:text-red-600 transition-all"
        aria-label="Delete document"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
