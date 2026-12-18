"use client";

import Dashboard from "@/components/Dashboard";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { useTasks } from "@/hooks/useTasks";

export default function Home() {
  const { tasks, loaded, addTask, editTask, toggleTask, deleteTask } = useTasks();
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <main className="mx-auto max-w-2xl space-y-6 px-4 py-10">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Task Manager</h1>
        <p className="text-slate-500">Stay organized and get things done.</p>
      </header>

      <Dashboard total={tasks.length} completed={completed} />
      <TaskForm onAdd={addTask} />

      {loaded && (
        <TaskList tasks={tasks} onToggle={toggleTask} onEdit={editTask} onDelete={deleteTask} />
      )}
    </main>
  );
}
