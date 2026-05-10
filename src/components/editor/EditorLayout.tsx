"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { SidebarProvider, useSidebar } from "@/context/SidebarContext";
import LeftSidebar from "@/components/sidebar/LeftSidebar";
import RightSidebar from "@/components/sidebar/RightSidebar";
import TiptapEditor from "@/components/editor/TiptapEditor";
import OutlinePanel from "@/components/editor/OutlinePanel";
import type { Editor } from "@tiptap/react";
import { FilePlus, ListCollapse, ChevronDown } from "lucide-react";

interface Document {
  id: string;
  title: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

function EditorPageContent() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedContent, setSelectedContent] = useState("");
  const [editor, setEditor] = useState<Editor | null>(null);
  const [outlineOpen, setOutlineOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const fetchDocuments = useCallback(async () => {
    try {
      const res = await fetch("/api/documents");
      const data = await res.json();
      setDocuments(data);
    } catch (err) {
      console.error("Failed to fetch documents:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const selectDocument = useCallback(async (id: string) => {
    setSelectedId(id);
    try {
      const res = await fetch(`/api/documents/${id}`);
      const data = await res.json();
      setSelectedContent(data.content);
    } catch (err) {
      console.error("Failed to fetch document:", err);
    }
  }, []);

  const createDocument = useCallback(async () => {
    try {
      const res = await fetch("/api/documents", { method: "POST" });
      const doc = await res.json();
      setDocuments((prev) => [doc, ...prev]);
      setSelectedId(doc.id);
      setSelectedContent("");
    } catch (err) {
      console.error("Failed to create document:", err);
    }
  }, []);

  const deleteDocument = useCallback(async (id: string) => {
    setDeleteLoading(id);
    try {
      await fetch(`/api/documents/${id}`, { method: "DELETE" });
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      if (selectedId === id) {
        setSelectedId(null);
        setSelectedContent("");
      }
    } catch (err) {
      console.error("Failed to delete document:", err);
    } finally {
      setDeleteLoading(null);
    }
  }, [selectedId]);

  const handleEditorUpdate = useCallback((content: string) => {
    setSelectedContent(content);
    if (!selectedId) return;

    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(async () => {
      try {
        await fetch(`/api/documents/${selectedId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content }),
        });
      } catch (err) {
        console.error("Failed to save document:", err);
      }
    }, 800);
  }, [selectedId]);

  // Update document title when content first arrives for a new doc
  const hasContentSet = useRef(false);
  useEffect(() => {
    hasContentSet.current = selectedContent !== "";
  }, [selectedContent]);

  return (
    <div className="flex h-screen bg-white">
      <LeftSidebar
        documents={documents}
        selectedId={selectedId}
        onSelect={selectDocument}
        onDelete={deleteDocument}
        onAdd={createDocument}
        onDeleteLoading={deleteLoading}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {selectedId ? (
          <div className="flex h-full">
            <div className="flex-1 min-w-0">
              <TiptapEditor
                key={selectedId}
                content={selectedContent}
                onUpdate={handleEditorUpdate}
                onEditorReady={setEditor}
              />
            </div>
            <div className="relative">
              <div
                className="transition-[width] duration-300 ease-in-out overflow-hidden border-l border-gray-200 bg-gray-50"
                style={{ width: outlineOpen ? 200 : 0 }}
              >
                <div className="w-[200px] h-full flex flex-col">
                  <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200">
                    <div className="flex items-center gap-1.5">
                      <ListCollapse className="w-3.5 h-3.5 text-gray-500" />
                      <span className="text-xs font-semibold text-gray-600">Outline</span>
                    </div>
                    <button
                      onClick={() => setOutlineOpen(false)}
                      className="p-1 rounded hover:bg-gray-200 transition-colors"
                      title="Close outline"
                    >
                      <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                    </button>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <OutlinePanel editor={editor} />
                  </div>
                </div>
              </div>
              {!outlineOpen && (
                <button
                  onClick={() => setOutlineOpen(true)}
                  className="absolute top-1/2 -left-7 -translate-y-1/2 z-10 p-1 rounded-r bg-white border border-l-0 border-gray-200 shadow-sm hover:bg-gray-50 transition-colors"
                  title="Open outline"
                >
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500 -rotate-90" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <FilePlus className="w-12 h-12 mb-4 text-gray-300" />
            <p className="text-lg font-medium">Select a document or create a new one</p>
            <p className="text-sm mt-1">Your thoughts, organized and refined</p>
            <button
              onClick={createDocument}
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
            >
              Create New Document
            </button>
          </div>
        )}
      </div>

      <RightSidebar />
    </div>
  );
}

export default function EditorLayout() {
  return (
    <SidebarProvider>
      <EditorPageContent />
    </SidebarProvider>
  );
}
