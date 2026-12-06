"use client";
    
    import { useState } from "react";
    import { BrowserHistory } from "../models/BrowserHistory";
    
    export default function BrowserNavigation() {
      const [history, setHistory] = useState<BrowserHistory>(() => new BrowserHistory());
      const [urlInput, setUrlInput] = useState("");
    
      // Adds a new page URL to history and clears forward history
      function visitPage(url: string): void {
        if (!url.trim()) return;
        const next = history.clone();
        next.visitPage(url);
        setHistory(next);
        setUrlInput("");
      }
    
      // Moves back to the previous page and returns the new current page URL
      function goBack(): string | null {
        if (!history.canGoBack()) return history.getCurrentPage();
        const next = history.clone();
        const newPage = next.goBack();
        setHistory(next);
        return newPage;
      }
    
      // Moves forward in history (if available) and returns the new current page URL
      function goForward(): string | null {
        if (!history.canGoForward()) return history.getCurrentPage();
        const next = history.clone();
        const newPage = next.goForward();
        setHistory(next);
        return newPage;
      }
    
      // Returns the URL of the current page
      function getCurrentPage(): string | null {
        return history.getCurrentPage();
      }
    
      return (
        <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-zinc-200 bg-white
        p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          {/* Header */}
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Browser Navigation History
          </h2>
    
          {/* Navigation Bar */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={goBack}
              disabled={!history.canGoBack()}
              className="cursor-pointer rounded-lg border border-zinc-200 px-3 py-1.5
              text-sm font-medium text-zinc-700 transition hover:bg-zinc-100
              disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700
              dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              ← Back
            </button>
    
            <button
              type="button"
              onClick={goForward}
              disabled={!history.canGoForward()}
              className="cursor-pointer rounded-lg border border-zinc-200 px-3 py-1.5
              text-sm font-medium text-zinc-700 transition hover:bg-zinc-100
              disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700
              dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Forward →
            </button>
    
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && visitPage(urlInput)}
              placeholder="Enter URL (e.g. github.com)"
              className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5
              text-sm text-zinc-900 outline-none focus:border-zinc-400 focus:bg-white
              dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-100"
            />
    
            <button
              type="button"
              onClick={() => visitPage(urlInput)}
              className="cursor-pointer rounded-lg bg-zinc-900 px-3.5 py-1.5 text-sm
              font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100
              dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              Visit
            </button>
          </div>
    
          {/* Current Page */}
          <div className="mt-4 rounded-xl bg-zinc-50 px-3.5 py-2.5 text-sm
          dark:bg-zinc-800/50">
            <span className="text-xs font-medium uppercase tracking-wide text-zinc-400">
              Current Page
            </span>
            <p className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
              {getCurrentPage() || <span className="italic font-normal text-zinc-400">No
              page visited yet</span>}
            </p>
          </div>

          {/* Back & Forward Stack Preview */}
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-zinc-200 p-3 dark:border-zinc-800">
              <p className="font-medium text-zinc-500">Back Stack
              ({history.getBackHistory().length})</p>
              <p className="mt-1 text-zinc-700 dark:text-zinc-300">
                {history.getBackHistory().join(" → ") || "Empty"}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 p-3 dark:border-zinc-800">
              <p className="font-medium text-zinc-500">Forward Stack
              ({history.getForwardHistory().length})</p>
              <p className="mt-1 text-zinc-700 dark:text-zinc-300">
                {history.getForwardHistory().join(" → ") || "Empty"}
              </p>
            </div>
          </div>
        </div>
      );
    }