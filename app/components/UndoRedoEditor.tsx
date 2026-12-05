
"use client";

import { useEffect, useState } from "react";
import {TextHistory} from "../models/TextHistory";

export default function UndoRedoEditor() {
  const [history, setHistory] = useState<TextHistory>(() => new TextHistory());

  // Store the new text change in history for future undo/redo operations
  function handleInputChange(newText: string): void {
    setHistory((prev) => {
      const next = prev.clone(); // clone prev so React receives a new object reference and re-renders without mutating state
      next.write(newText);
      return next;
    });
  }

  // Move back to the previous recorded text state
  function undo(): void {
    setHistory((prev) => {
      const next = prev.clone();
      next.undo();
      return next;
    });
  }

  // Move forward to a previously undone text state if available
  function redo(): void {
    setHistory((prev) => {
      const next = prev.clone();
      next.redo();
      return next;
    });
  }

  // Register global keyboard shortcuts (Ctrl/Cmd+Z for undo, Ctrl/Cmd+Y or Shift+Z for redo) and clean up on unmount
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) { // listen for modifier key combinations (Ctrl or Cmd)
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();

      if (key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (key === "y" || (key === "z" && e.shiftKey)) {
        e.preventDefault();
        redo();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Undo / Redo Editor
        </h2>
        <span className="text-xs text-zinc-400">Ctrl+Z · Ctrl+Y</span>
      </div>

      {/* Textarea */}
      <textarea
        rows={6}
        value={history.getText()}
        onChange={(e) => handleInputChange(e.target.value)}
        placeholder="Start typing..."
        className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-sm text-zinc-900 outline-none transition focus:border-zinc-400 focus:bg-white dark:border-zinc-700 dark:bg-zinc-800/60
        dark:text-zinc-100 dark:focus:border-zinc-500 dark:focus:bg-zinc-800"
      />

      {/* Controls */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-2">
          <p
            onClick={undo}
            // disabled={!history.canUndo()}
            className="rounded-lg border border-zinc-200 px-3.5 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200
            dark:hover:bg-zinc-800"
          >
            Undo <span className="ml-1 text-xs text-zinc-400">{history.getUndoCount()}</span>
          </p>

          <p
            onClick={redo}
            // disabled={!history.canRedo()}
            className="rounded-lg border border-zinc-200 px-3.5 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200
            dark:hover:bg-zinc-800"
          >
            Redo <span className="ml-1 text-xs text-zinc-400">{history.getRedoCount()}</span>
          </p>
        </div>

        <span className="text-xs text-zinc-400">
          {history.getText().length} chars
        </span>
      </div>

      {/* Current State */}
      <div className="mt-4 rounded-xl bg-zinc-50 px-3.5 py-2.5 text-sm dark:bg-zinc-800/50">
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-400">
          Current Text
        </span>
        <p className="mt-1 whitespace-pre-wrap text-zinc-800 dark:text-zinc-200">
          {history.getText() || <span className="italic text-zinc-400">Empty</span>}
        </p>
      </div>
    </div>
  );}