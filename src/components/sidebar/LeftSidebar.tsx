"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import DocumentItem from "@/components/ui/DocumentItem";
import CollapseButton from "@/components/sidebar/CollapseButton";
import UserButton from "@/components/auth/UserButton";
import SettingsDialog from "@/components/auth/SettingsDialog";
import { useSidebar } from "@/context/SidebarContext";
import { FilePlus, Settings } from "lucide-react";

interface Document {
  id: string;
  title: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

interface LeftSidebarProps {
  documents: Document[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  onDeleteLoading: string | null;
}

export default function LeftSidebar({ documents, selectedId, onSelect, onDelete, onAdd, onDeleteLoading }: LeftSidebarProps) {
  const { leftOpen, toggleLeft } = useSidebar();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
    <div
      className="relative transition-[width] duration-300 ease-in-out overflow-hidden"
      style={{ width: leftOpen ? 260 : 0 }}
    >
      <div className="w-[260px] h-full flex flex-col bg-white border-r border-gray-200">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Momento" width={24} height={24} className="rounded" />
            <h2 className="text-sm font-semibold text-gray-700">Momento</h2>
          </div>
          <button
            onClick={onAdd}
            className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded transition-colors"
            title="New document"
          >
            <FilePlus className="w-3.5 h-3.5" />
            New
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {documents.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 px-4">
              <p className="text-sm text-center">No documents yet</p>
              <p className="text-xs mt-1">Click &quot;New&quot; to create one</p>
            </div>
          ) : (
            documents.map((doc) => (
              <DocumentItem
                key={doc.id}
                document={doc}
                isActive={doc.id === selectedId}
                onClick={() => onSelect(doc.id)}
                onDelete={() => onDelete(doc.id)}
              />
            ))
          )}
        </div>
        <div className="border-t border-gray-200 px-4 py-3 flex items-center justify-between">
          <UserButton />
          <button
            onClick={() => setSettingsOpen(true)}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
            title="设置"
          >
            <Settings size={18} />
          </button>
        </div>
      </div>
      <div className="absolute top-1/2 -right-0 -translate-y-1/2 z-10">
        <CollapseButton isOpen={leftOpen} side="left" onClick={toggleLeft} />
      </div>
    </div>
    <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
