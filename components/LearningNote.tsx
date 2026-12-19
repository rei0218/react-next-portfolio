"use client";

import { useState } from "react";

export function LearningNote() {
  const [open, setOpen] = useState(false);
  return (
    <section>
      <button type="button" aria-expanded={open}
        aria-controls="learning-note-panel"
        onClick={() => setOpen(!open)}>
        学習メモを{open ? "閉じる" : "開く"}
      </button>
      <p id="learning-note-panel" hidden={!open}>
        Reactで学んだ状態の扱いをNext.jsでも使っています。
      </p>
    </section>
  );
}