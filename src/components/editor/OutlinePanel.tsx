"use client";

import type { Editor } from "@tiptap/react";
import { useState, useEffect } from "react";

interface HeadingItem {
  id: string;
  level: number;
  text: string;
}

interface OutlinePanelProps {
  editor: Editor | null;
}

export default function OutlinePanel({ editor }: OutlinePanelProps) {
  const [headings, setHeadings] = useState<HeadingItem[]>([]);

  useEffect(() => {
    if (!editor) return;

    const extractHeadings = () => {
      const json = editor.getJSON();
      const items: HeadingItem[] = [];
      let headingIndex = 0;

      const parseNodes = (nodes: unknown[]) => {
        for (const node of nodes) {
          const n = node as Record<string, unknown>;
          if (n.type === "heading" && n.attrs) {
            const attrs = n.attrs as Record<string, unknown>;
            const level = attrs.level as number;
            const content = ((n.content ?? []) as Record<string, unknown>[])
              .map((c) => c.text ?? "")
              .join("");
            if (content.trim()) {
              items.push({
                id: `heading-${headingIndex++}`,
                level,
                text: content.trim(),
              });
            }
          }
          if (n.content) {
            parseNodes(n.content as unknown[]);
          }
        }
      };

      if ((json as Record<string, unknown>).content) {
        parseNodes(
          (json as Record<string, unknown>).content as Record<string, unknown>[]
        );
      }
      setHeadings(items);
    };

    editor.on("update", extractHeadings);
    editor.on("selectionUpdate", extractHeadings);
    extractHeadings();

    return () => {
      editor.off("update", extractHeadings);
      editor.off("selectionUpdate", extractHeadings);
    };
  }, [editor]);

  const scrollToHeading = (_heading: HeadingItem, index: number) => {
    if (!editor) return;
    const { content } = editor.state.doc.firstChild?.content ?? { content: [] };
    let pos = 0;
    let headingCount = 0;

    // Find the position of the heading in the document
    editor.state.doc.descendants((node, position) => {
      if (node.type.name === "heading" && headingCount === index) {
        pos = position + 1;
        return false;
      }
      if (node.type.name === "heading") {
        headingCount++;
      }
      return true;
    });

    if (pos > 0) {
      editor.commands.setTextSelection(pos);
      editor.commands.scrollIntoView();
    }
  };

  if (!editor || headings.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400 text-sm">
        No headings yet
      </div>
    );
  }

  return (
    <div className="overflow-y-auto h-full px-3 py-2">
      {headings.map((heading, index) => (
        <div
          key={heading.id}
          className="cursor-pointer hover:text-gray-900 text-gray-600 transition-colors py-1"
          style={{ paddingLeft: (heading.level - 1) * 16 }}
          onClick={() => scrollToHeading(heading, index)}
        >
          <span
            className={`text-sm truncate ${
              heading.level === 1
                ? "font-semibold"
                : heading.level === 2
                ? "font-medium"
                : "font-normal"
            }`}
          >
            {heading.text}
          </span>
        </div>
      ))}
    </div>
  );
}
