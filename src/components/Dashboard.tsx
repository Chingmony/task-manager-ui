interface Props {
  total: number;
  completed: number;
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-1 text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

export default function Dashboard({ total, completed }: Props) {
  const pct = total ? Math.round((completed / total) * 100) : 0;
  return (
    <section className="space-y-3">
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Total" value={total} color="text-indigo-600" />
        <Stat label="Completed" value={completed} color="text-emerald-600" />
        <Stat label="Pending" value={total - completed} color="text-amber-600" />
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200" aria-label={`${pct}% complete`}>
        <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </section>
  );
}
