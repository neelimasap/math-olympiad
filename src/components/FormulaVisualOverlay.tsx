"use client";

import { X } from "lucide-react";

export default function FormulaVisualOverlay({
  label,
  visual,
  onClose,
}: {
  label: string;
  visual: string;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: "rgba(0,0,0,0.55)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white p-5"
        style={{ boxShadow: "0 8px 0 0 #3730a3", border: "2px solid #c7d2fe" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <p className="font-baloo text-base font-black text-gray-800">{label}</p>
          <button
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-all active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div
          className="w-full overflow-hidden rounded-2xl"
          dangerouslySetInnerHTML={{ __html: visual }}
        />
        <p className="mt-3 text-center text-xs font-bold text-gray-400">Tap anywhere to close</p>
      </div>
    </div>
  );
}
