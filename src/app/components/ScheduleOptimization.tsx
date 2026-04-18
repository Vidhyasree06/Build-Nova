import { useState } from "react";
import { Calendar, Zap, CheckCircle, Clock, PlayCircle, AlertCircle } from "lucide-react";

type Phase = {
  id: number;
  name: string;
  start: string;
  end: string;
  duration: number;
  progress: number;
  status: "Completed" | "In Progress" | "Pending" | "At Risk";
  workers: number;
  cost: string;
  tasks: string[];
  dependencies: string;
  color: string;
};

function parseDate(str: string) {
  return new Date(str);
}

function formatDate(str: string) {
  return new Date(str).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function daysBetween(a: string, b: string) {
  return Math.ceil((parseDate(b).getTime() - parseDate(a).getTime()) / (1000 * 60 * 60 * 24));
}

const defaultPhases: Phase[] = [
  {
    id: 1, name: "Site Preparation & Foundation",
    start: "2026-01-01", end: "2026-01-12", duration: 12, progress: 100, status: "Completed",
    workers: 35, cost: "₹8.5 L", color: "bg-green-500",
    tasks: ["Land survey & soil testing", "Excavation", "Footings & foundation", "Backfilling"],
    dependencies: "—",
  },
  {
    id: 2, name: "Structural Framework",
    start: "2026-01-13", end: "2026-02-20", duration: 39, progress: 100, status: "Completed",
    workers: 62, cost: "₹28 L", color: "bg-green-500",
    tasks: ["Columns & beams", "Slab casting", "Brickwork (floors 1–3)", "Plinth protection"],
    dependencies: "Phase 1",
  },
  {
    id: 3, name: "Roofing & Waterproofing",
    start: "2026-02-21", end: "2026-03-05", duration: 13, progress: 72, status: "In Progress",
    workers: 28, cost: "₹12 L", color: "bg-orange-500",
    tasks: ["Roof slab", "Waterproofing membrane", "Parapet walls", "Drainage system"],
    dependencies: "Phase 2",
  },
  {
    id: 4, name: "External Finishing",
    start: "2026-03-06", end: "2026-03-25", duration: 20, progress: 0, status: "Pending",
    workers: 40, cost: "₹10 L", color: "bg-slate-400",
    tasks: ["External plastering", "Paint & texture", "Window installation", "External tiles"],
    dependencies: "Phase 3",
  },
  {
    id: 5, name: "MEP (Electrical, Plumbing, HVAC)",
    start: "2026-03-10", end: "2026-04-02", duration: 24, progress: 0, status: "Pending",
    workers: 30, cost: "₹14 L", color: "bg-slate-400",
    tasks: ["Electrical wiring & panels", "Plumbing rough-in", "HVAC ducting", "Fire safety systems"],
    dependencies: "Phase 3 (partial)",
  },
  {
    id: 6, name: "Interior Finishing",
    start: "2026-04-03", end: "2026-04-15", duration: 13, progress: 0, status: "Pending",
    workers: 55, cost: "₹16 L", color: "bg-slate-400",
    tasks: ["Flooring & tiles", "Ceiling work", "Painting", "Fixtures & fittings", "Doors & windows"],
    dependencies: "Phases 4 & 5",
  },
  {
    id: 7, name: "Site Clearance & Handover",
    start: "2026-04-16", end: "2026-04-22", duration: 7, progress: 0, status: "Pending",
    workers: 15, cost: "₹2 L", color: "bg-slate-400",
    tasks: ["Debris clearance", "Final inspection", "Snag list rectification", "Documentation & handover"],
    dependencies: "All Phases",
  },
];

const statusConfig = {
  Completed: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle, dot: "bg-green-500" },
  "In Progress": { bg: "bg-orange-100", text: "text-orange-700", icon: PlayCircle, dot: "bg-orange-500" },
  Pending: { bg: "bg-slate-100", text: "text-slate-500", icon: Clock, dot: "bg-slate-400" },
  "At Risk": { bg: "bg-red-100", text: "text-red-600", icon: AlertCircle, dot: "bg-red-500" },
};

const projectStartDate = "2026-01-01";
const projectEndDate = "2026-04-22";
const totalDays = daysBetween(projectStartDate, projectEndDate);

export function ScheduleOptimization() {
  const [phases, setPhases] = useState<Phase[]>(defaultPhases);
  const [selectedPhase, setSelectedPhase] = useState<Phase | null>(null);
  const [form, setForm] = useState({ projectName: "", startDate: "", totalWeeks: "" });
  const [customGenerated, setCustomGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setCustomGenerated(true);
      setLoading(false);
    }, 1500);
  };

  const getBarLeft = (start: string) => {
    const days = daysBetween(projectStartDate, start);
    return Math.max(0, (days / totalDays) * 100);
  };

  const getBarWidth = (start: string, end: string) => {
    const days = daysBetween(start, end);
    return Math.max(1, (days / totalDays) * 100);
  };

  const projectProgress = Math.round(phases.reduce((s, p) => s + (p.duration * p.progress / 100), 0) / phases.reduce((s, p) => s + p.duration, 0) * 100);

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
          <Calendar size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-slate-800" style={{ fontSize: "1.3rem", fontWeight: 700 }}>Construction Schedule Optimization</h1>
          <p className="text-slate-500 text-sm">AI-generated optimal project timeline with phase-wise planning</p>
        </div>
      </div>

      {/* Custom Project Form */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
        <h2 className="text-slate-800 mb-3" style={{ fontSize: "0.95rem", fontWeight: 600 }}>Generate Custom Schedule</h2>
        <form onSubmit={handleGenerate} className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="block text-slate-600 text-xs mb-1">Project Name</label>
            <input type="text" placeholder="My Construction Project" value={form.projectName}
              onChange={e => setForm({ ...form, projectName: e.target.value })}
              className="px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500 w-52" />
          </div>
          <div>
            <label className="block text-slate-600 text-xs mb-1">Start Date</label>
            <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })}
              className="px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label className="block text-slate-600 text-xs mb-1">Total Weeks</label>
            <input type="number" placeholder="16" min={4} max={104} value={form.totalWeeks}
              onChange={e => setForm({ ...form, totalWeeks: e.target.value })}
              className="px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500 w-28" />
          </div>
          <button type="submit" disabled={loading}
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all disabled:opacity-70"
            style={{ fontWeight: 600 }}>
            {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating...</> : <><Zap size={16} /> AI Generate</>}
          </button>
        </form>
        {customGenerated && (
          <div className="mt-3 bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-green-700 text-sm">
            ✅ Custom schedule generated! The timeline below shows the AI-optimized construction phases.
          </div>
        )}
      </div>

      {/* Project Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Project Start", value: "1 Jan 2026", icon: "📅" },
          { label: "Project End", value: "22 Apr 2026", icon: "🏁" },
          { label: "Total Duration", value: `${totalDays} Days`, icon: "⏳" },
          { label: "Overall Progress", value: `${projectProgress}%`, icon: "📊" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className="text-slate-800" style={{ fontSize: "1.1rem", fontWeight: 700 }}>{s.value}</p>
            <p className="text-slate-400 text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Gantt Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-slate-800" style={{ fontSize: "1rem", fontWeight: 600 }}>Project Gantt Chart</h2>
          <p className="text-slate-400 text-xs mt-0.5">Jan 2026 → Apr 2026 | Click a phase to see details</p>
        </div>
        {/* Month headers */}
        <div className="px-4 pt-3">
          <div className="flex pl-52 mb-2">
            {["Jan '26", "Feb '26", "Mar '26", "Apr '26"].map(m => (
              <div key={m} className="flex-1 text-xs text-slate-400 text-center border-l border-slate-100">{m}</div>
            ))}
          </div>
          <div className="space-y-2 pb-4">
            {phases.map((phase) => {
              const cfg = statusConfig[phase.status];
              const IconComp = cfg.icon;
              return (
                <div key={phase.id}
                  className="flex items-center gap-2 cursor-pointer group"
                  onClick={() => setSelectedPhase(selectedPhase?.id === phase.id ? null : phase)}>
                  {/* Phase label */}
                  <div className="w-52 flex-shrink-0 flex items-center gap-2 pr-2">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
                    <span className="text-xs text-slate-600 truncate group-hover:text-slate-900 transition-colors" style={{ fontWeight: 500 }}>{phase.name}</span>
                  </div>
                  {/* Bar */}
                  <div className="flex-1 relative h-7 bg-slate-50 rounded-lg overflow-hidden border border-slate-100">
                    <div
                      className={`absolute h-full rounded-lg opacity-90 flex items-center px-2 transition-all group-hover:opacity-100`}
                      style={{
                        left: `${getBarLeft(phase.start)}%`,
                        width: `${getBarWidth(phase.start, phase.end)}%`,
                        background: phase.status === "Completed" ? "#22c55e" :
                          phase.status === "In Progress" ? "#f97316" :
                          phase.status === "At Risk" ? "#ef4444" : "#94a3b8",
                        minWidth: "20px"
                      }}
                    >
                      {/* Progress fill */}
                      <div className="absolute inset-0 bg-black/10 rounded-lg"
                        style={{ width: `${phase.progress}%` }} />
                      <span className="relative text-white text-xs truncate" style={{ fontWeight: 600, fontSize: "10px" }}>
                        {phase.status === "Completed" ? "✓" : phase.status === "In Progress" ? `${phase.progress}%` : ""}
                      </span>
                    </div>
                  </div>
                  {/* Dates */}
                  <div className="w-32 flex-shrink-0 text-right">
                    <span className="text-slate-400 text-xs">{formatDate(phase.start)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Phase Detail Panel */}
      {selectedPhase && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs px-2 py-0.5 rounded-full ${statusConfig[selectedPhase.status].bg} ${statusConfig[selectedPhase.status].text}`}>
                  {selectedPhase.status}
                </span>
                <span className="text-xs text-slate-400">Phase {selectedPhase.id} of {phases.length}</span>
              </div>
              <h3 className="text-slate-800" style={{ fontSize: "1.1rem", fontWeight: 700 }}>{selectedPhase.name}</h3>
            </div>
            <button onClick={() => setSelectedPhase(null)} className="text-slate-400 hover:text-slate-600 text-xs">✕ Close</button>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-3">
              {[
                { label: "Start Date", value: formatDate(selectedPhase.start) },
                { label: "End Date", value: formatDate(selectedPhase.end) },
                { label: "Duration", value: `${selectedPhase.duration} Days` },
                { label: "Progress", value: `${selectedPhase.progress}%` },
                { label: "Workers Required", value: `${selectedPhase.workers} persons` },
                { label: "Estimated Cost", value: selectedPhase.cost },
                { label: "Dependencies", value: selectedPhase.dependencies },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm border-b border-slate-50 pb-2">
                  <span className="text-slate-500">{label}</span>
                  <span className="text-slate-800" style={{ fontWeight: 600 }}>{value}</span>
                </div>
              ))}
              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Phase Progress</span>
                  <span>{selectedPhase.progress}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-orange-500 to-green-500 rounded-full transition-all"
                    style={{ width: `${selectedPhase.progress}%` }} />
                </div>
              </div>
            </div>
            <div>
              <p className="text-slate-700 text-sm mb-2" style={{ fontWeight: 600 }}>Phase Tasks</p>
              <div className="space-y-2">
                {selectedPhase.tasks.map((task, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      selectedPhase.progress === 100 ? "bg-green-100" :
                      i < Math.round(selectedPhase.tasks.length * selectedPhase.progress / 100) ? "bg-orange-100" : "bg-slate-100"
                    }`}>
                      {selectedPhase.progress === 100 || i < Math.round(selectedPhase.tasks.length * selectedPhase.progress / 100)
                        ? <CheckCircle size={12} className={selectedPhase.progress === 100 ? "text-green-600" : "text-orange-500"} />
                        : <Clock size={12} className="text-slate-400" />}
                    </div>
                    {task}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Phase Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-slate-800" style={{ fontSize: "1rem", fontWeight: 600 }}>Phase-wise Schedule Summary</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                {["Phase", "Start Date", "End Date", "Duration", "Workers", "Cost (₹)", "Status"].map(h => (
                  <th key={h} className="text-left text-xs text-slate-500 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {phases.map(p => {
                const cfg = statusConfig[p.status];
                return (
                  <tr key={p.id} className="hover:bg-slate-50/50 cursor-pointer" onClick={() => setSelectedPhase(p)}>
                    <td className="px-4 py-3 text-sm text-slate-800" style={{ fontWeight: 500 }}>{p.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{formatDate(p.start)}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{formatDate(p.end)}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{p.duration} days</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{p.workers}</td>
                    <td className="px-4 py-3 text-sm text-slate-700" style={{ fontWeight: 600 }}>{p.cost}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.text}`}>{p.status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
