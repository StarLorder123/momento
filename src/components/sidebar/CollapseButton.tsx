"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface CollapseButtonProps {
  isOpen: boolean;
  side: "left" | "right";
  onClick: () => void;
}

export default function CollapseButton({ isOpen, side, onClick }: CollapseButtonProps) {
  return (
    <button
      onClick={onClick}
      className="absolute z-10 flex items-center justify-center w-5 h-8 -translate-y-1/2 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition-colors top-1/2"
      style={side === "left" ? { left: -12 } : { right: -12 }}
      aria-label={isOpen ? (side === "left" ? "Close document list" : "Close AI chat") : (side === "left" ? "Open document list" : "Open AI chat")}
    >
      {side === "left" ? (
        isOpen ? (
          <ChevronLeft className="w-3 h-3 text-gray-500" />
        ) : (
          <ChevronRight className="w-3 h-3 text-gray-500" />
        )
      ) : isOpen ? (
        <ChevronRight className="w-3 h-3 text-gray-500" />
      ) : (
        <ChevronLeft className="w-3 h-3 text-gray-500" />
      )}
    </button>
  );
}
