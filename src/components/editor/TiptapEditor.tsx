"use client";

import { useEffect, useRef } from "react";
import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { TextStyle } from "@tiptap/extension-text-style";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Placeholder from "@tiptap/extension-placeholder";
import Heading from "@tiptap/extension-heading";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { createLowlight } from "lowlight";
import Blockquote from "@tiptap/extension-blockquote";
import TextAlign from "@tiptap/extension-text-align";
import EditorToolbar from "./EditorToolbar";

interface TiptapEditorProps {
  content?: string;
  onUpdate?: (content: string) => void;
  onCreate?: (content: string) => void;
  onEditorReady?: (editor: Editor | null) => void;
}

const lowlight = createLowlight();

export default function TiptapEditor({ content, onUpdate, onCreate, onEditorReady }: TiptapEditorProps) {
  const onCreateRef = useRef(onCreate);
  onCreateRef.current = onCreate ?? (() => {});

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      Underline,
      TextStyle,
      TaskList,
      TaskItem,
      Placeholder.configure({ placeholder: "Start writing your thoughts..." }),
      Heading.configure({ levels: [1, 2, 3] }),
      BulletList,
      OrderedList,
      Link.configure({ openOnClick: true }),
      Image,
      HorizontalRule,
      CodeBlockLowlight.configure({ lowlight }),
      Blockquote,
      TextAlign.configure({ types: ["heading", "paragraph"], alignments: ["left", "center", "right"] }),
    ],
    content: content || "",
    editorProps: {
      attributes: {
        class: "tiptap prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none max-w-none h-full",
      },
    },
    onUpdate: ({ editor }) => {
      const json = editor.getJSON();
      onUpdate?.(JSON.stringify(json));
    },
    onCreate: ({ editor }) => {
      const json = editor.getJSON();
      onCreateRef.current?.(JSON.stringify(json));
    },
  });

  // Handle external content changes
  useEffect(() => {
    onEditorReady?.(editor);
  }, [editor, onEditorReady]);
  useEffect(() => {
    if (editor && content && content !== JSON.stringify(editor.getJSON())) {
      try {
        const parsed = JSON.parse(content);
        editor.commands.setContent(parsed);
      } catch {
        editor.commands.setContent(content);
      }
    }
  }, [content, editor]);

  if (!editor) return null;

  return (
    <div className="flex flex-col h-full">
      <EditorToolbar editor={editor} />
      <div className="flex-1 overflow-y-auto">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
