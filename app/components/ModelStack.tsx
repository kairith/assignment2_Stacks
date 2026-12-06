//pure single-stack  (LIFO)
"use client";
import { useState } from "react";
import Stack from "../models/Stack"; // take existing stack class from models/Stack.ts

export default function ModalStack() { // define a React component to manage a stack of modals
  const [modalStack, setModalStack] = useState<Stack<string>>(() => new
  Stack<string>());
  const [counter, setCounter] = useState(1);

  // Pushes a new modal ID onto the top of the modal stack (LIFO)
function openModal(modalId: string): void {
// // - Pushes a new modal ID to the modal stack.

  const cleanId = modalId.trim();
  if (!cleanId) return;

  setModalStack((prev) => {
    if (prev.toArray().includes(cleanId)) return prev;
    const next = prev.clone();
    next.push(cleanId);
    return next;
  });
}

function closeModal(): void {
// - Removes the top modal from the modal stack.
  setModalStack((prev) => {
    if (prev.isEmpty()) return prev;
    const next = prev.clone();
    next.pop();
    return next;
  });
}

   function getOpenModals(): string[] {
    // - Returns a list of currently open modals.
    return modalStack.toArray();
  }

    function handleopenModel(): void{
      openModal(`Modal-${counter}`);
      setCounter((c) => c + 1);
    }

    const openModals = getOpenModals();

   return (
    <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-zinc-200 bg-white
    p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Nested Modal Stack
        </h2>
        <span className="text-xs text-zinc-400">LIFO · {openModals.length} open</span>
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleopenModel}
          className="cursor-pointer rounded-lg bg-zinc-900 px-3.5 py-1.5 text-sm
          font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100
          dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          + Open Modal
        </button>

        {/* <button
          type="button"
          onClick={closeModal}
          disabled={modalStack.isEmpty()}
          className="cursor-pointer rounded-lg border border-zinc-200 px-3.5 py-1.5
          text-sm font-medium text-zinc-700 transition hover:bg-zinc-100
          disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700
          dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Close Top Modal
        </button> */}
      </div>

      {/* Current Stack State */}
      <div className="mt-4 rounded-xl bg-zinc-50 px-3.5 py-2.5 text-sm
      dark:bg-zinc-800/50">
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-400">
          Open Modals (Bottom → Top)
        </span>
        <p className="mt-1 text-zinc-800 dark:text-zinc-200">
          {openModals.length > 0 ? (
            openModals.join(" → ")
          ) : (
            <span className="italic text-zinc-400">No modals open</span>
          )}
        </p>
      </div>

      {/* Stacked Modal Popups */}
      {openModals.map((modalId, index) => {
        const isTopModal = index === openModals.length - 1;

        return (
          <div
            key={modalId}
            style={{ zIndex: 10 + index }}
            className="fixed inset-0 flex items-center justify-center bg-black/30"
          >
            <div
              style={{ transform: `translate(${index * 20}px, ${index * 20}px)` }}
              className="w-80 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl
              dark:border-zinc-700 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-zinc-900
                dark:text-zinc-100">
                  {modalId}
                </h3>
                <span className="text-xs text-zinc-400">
                  {isTopModal ? "Top of stack" : `Layer ${index + 1}`}
                </span>
              </div>

              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                {isTopModal
                  ? "This is the top modal. You can close it or open another modal ontop."
                  : "Close the modal(s) above this one first (LIFO)."
                }
              </p>

              {/* Show currently open stack inside the modal too */}
              <p className="mt-3 rounded-lg bg-zinc-100 px-2.5 py-1.5 text-xs
              text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                Stack: {openModals.join(" → ")}
              </p>

              <div className="mt-4 flex justify-end gap-2">
                {isTopModal && (
                  <>
                    <button
                      type="button"
                      onClick={handleopenModel}
                      className="cursor-pointer rounded-lg bg-zinc-900 px-3 py-1.5
                      text-xs font-medium text-white transition hover:bg-zinc-700
                      dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                    >
                      + Open Nested
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="cursor-pointer rounded-lg border border-zinc-200 px-3
                      py-1.5 text-xs font-medium text-zinc-700 transition
                      hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200
                      dark:hover:bg-zinc-800"
                    >
                      Close
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

}
