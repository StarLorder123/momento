"use client";

import type { Editor } from "@tiptap/react";
import { useRef } from "react";
import {
  Bold, Italic, Underline, Strikethrough,
  List, ListOrdered, CheckSquare,
  Heading1, Heading2, Heading3,
  Code, Quote, AlignLeft, AlignCenter, AlignRight,
  Link as LinkIcon, Minus, Undo, Redo, Image as ImageIcon,
} from "lucide-react";

interface EditorToolbarProps {
  editor: Editor;
}

type ToolbarButton = {
  icon: React.ReactNode;
  onClick: () => void;
  isActive?: boolean;
  tooltip?: string;
  title: string;
};

export default function EditorToolbar({ editor }: EditorToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      editor.chain().focus().setImage({ src: reader.result as string }).run();
    };
    reader.readAsDataURL(file);
  };

  const buttons: ToolbarButton[] = [
    { icon: <Heading1 className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(), isActive: editor.isActive("heading", { level: 1 }), title: "Heading 1" },
    { icon: <Heading2 className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(), isActive: editor.isActive("heading", { level: 2 }), title: "Heading 2" },
    { icon: <Heading3 className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(), isActive: editor.isActive("heading", { level: 3 }), title: "Heading 3" },
    { icon: <Bold className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleBold().run(), isActive: editor.isActive("bold"), title: "Bold" },
    { icon: <Italic className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleItalic().run(), isActive: editor.isActive("italic"), title: "Italic" },
    { icon: <Underline className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleUnderline().run(), isActive: editor.isActive("underline"), title: "Underline" },
    { icon: <Strikethrough className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleStrike().run(), isActive: editor.isActive("strike"), title: "Strikethrough" },
    { icon: <List className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleBulletList().run(), isActive: editor.isActive("bulletList"), title: "Bullet List" },
    { icon: <ListOrdered className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleOrderedList().run(), isActive: editor.isActive("orderedList"), title: "Ordered List" },
    { icon: <CheckSquare className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleTaskList().run(), isActive: editor.isActive("taskItem"), title: "Task List" },
    { icon: <Code className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleCodeBlock().run(), isActive: editor.isActive("codeBlock"), title: "Code Block" },
    { icon: <Quote className="w-4 h-4" />, onClick: () => editor.chain().focus().toggleBlockquote().run(), isActive: editor.isActive("blockquote"), title: "Blockquote" },
    { icon: <AlignLeft className="w-4 h-4" />, onClick: () => editor.chain().focus().setTextAlign("left").run(), isActive: editor.isActive({ textAlign: "left" }), title: "Align Left" },
    { icon: <AlignCenter className="w-4 h-4" />, onClick: () => editor.chain().focus().setTextAlign("center").run(), isActive: editor.isActive({ textAlign: "center" }), title: "Align Center" },
    { icon: <AlignRight className="w-4 h-4" />, onClick: () => editor.chain().focus().setTextAlign("right").run(), isActive: editor.isActive({ textAlign: "right" }), title: "Align Right" },
    { icon: <LinkIcon className="w-4 h-4" />, onClick: () => {
      const url = window.prompt("Enter URL:");
      if (url) editor.chain().focus().setLink({ href: url }).run();
    }, isActive: editor.isActive("link"), title: "Link" },
    { icon: <ImageIcon className="w-4 h-4" />, onClick: () => fileInputRef.current?.click(), title: "Insert Image" },
    { icon: <Minus className="w-4 h-4" />, onClick: () => editor.chain().focus().setHorizontalRule().run(), title: "Horizontal Rule" },
  ];

  return (
    <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-200 bg-gray-50 flex-wrap">
      <button
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        className="p-1.5 rounded hover:bg-gray-200 disabled:opacity-30 transition-colors"
        title="Undo"
      >
        <Undo className="w-4 h-4 text-gray-600" />
      </button>
      <button
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        className="p-1.5 rounded hover:bg-gray-200 disabled:opacity-30 transition-colors"
        title="Redo"
      >
        <Redo className="w-4 h-4 text-gray-600" />
      </button>

      <div className="w-px h-5 bg-gray-200 mx-1" />

      {buttons.map((btn, i) => (
        <button
          key={i}
          onClick={btn.onClick}
          className={`p-1.5 rounded hover:bg-gray-200 transition-colors ${
            btn.isActive ? "bg-gray-200 text-blue-600" : "text-gray-600"
          }`}
          title={btn.title}
        >
          {btn.icon}
        </button>
      ))}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleImageUpload(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}
