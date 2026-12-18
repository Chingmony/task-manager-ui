"use client";

import { useCallback, useEffect, useState } from "react";
import type { Task } from "@/types/task";

const STORAGE_KEY = "tasks";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage once on the client.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setTasks(JSON.parse(raw));
    } catch {
      /* ignore corrupted data */
    }
    setLoaded(true);
  }, []);

  // Persist on every change (after initial load).
  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, loaded]);

  const addTask = useCallback((title: string) => {
    setTasks((t) => [
      { id: crypto.randomUUID(), title, completed: false, createdAt: Date.now() },
      ...t,
    ]);
  }, []);

  const editTask = useCallback((id: string, title: string) => {
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, title } : x)));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, completed: !x.completed } : x)));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((t) => t.filter((x) => x.id !== id));
  }, []);

  return { tasks, loaded, addTask, editTask, toggleTask, deleteTask };
}
