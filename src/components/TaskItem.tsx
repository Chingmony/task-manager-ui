"use client";

import { useState } from "react";
import type { Task } from "@/types/task";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

const btn = "rounded-md px-2.5 py-1 text-sm font-medium transition";

export default function TaskItem({ task, onToggle, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function save() {
    const value = draft.trim();
    if (value) onEdit(task.id, value);
    else setDraft(task.title);
    setEditing(false);
  }

  function cancel() {
    setDraft(task.title);
    setEditing(false);
  }

  return (
    <li className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label="Mark completed"
        className="h-5 w-5 shrink-0 cursor-pointer accent-emerald-600"
      />

      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
          className="min-w-0 flex-1 rounded-md border border-slate-300 px-2 py-1 text-slate-900 outline-none focus:border-indigo-500"
        />
      ) : (
        <span
          className={`min-w-0 flex-1 break-words ${
            task.completed ? "text-slate-400 line-through" : "text-slate-800"
          }`}
        >
          {task.title}
        </span>
      )}

      <div className="flex shrink-0 gap-1">
        {editing ? (
          <>
            <button onClick={save} className={`${btn} bg-indigo-600 text-white hover:bg-indigo-700`}>
              Save
            </button>
            <button onClick={cancel} className={`${btn} text-slate-600 hover:bg-slate-100`}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setEditing(true)} className={`${btn} text-indigo-600 hover:bg-indigo-50`}>
              Edit
            </button>
            <button onClick={() => onDelete(task.id)} className={`${btn} text-rose-600 hover:bg-rose-50`}>
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}
