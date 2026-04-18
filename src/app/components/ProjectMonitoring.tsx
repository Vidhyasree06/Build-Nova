import { useState } from "react";
import { Activity, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock, Save, BarChart2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

type PhaseMonitor = {
  id: number;
  name: string;
  expectedProgress: number;
  actualProgress: number;
  expectedDays: number;
  actualDays: number;
  workers: number;
  notes: string;
};

const initialPhases: PhaseMonitor[] = [
  { id: 1, name: "Site Preparation & Foundation", expectedProgress: 100, actualProgress: 100, expectedDays: 12, actualDays: 14, workers: 35, notes: "" },
  { id: 2, name: "Structural Framework", expectedProgress: 100, actualProgress: 100, expectedDays: 39, actualDays: 42, workers: 62, notes: "" },
  { id: 3, name: "Roofing & Waterproofing", expectedProgress: 85, actualProgress: 72, expectedDays: 13, actualDays: 16, workers: 28, notes: "" },
  { id: 4, name: "External Finishing", expectedProgress: 10, actualProgress: 0, expectedDays: 20, actualDays: 0, workers: 0, notes: "" },
  { id: 5, name: "MEP (Electrical, Plumbing)", expectedProgress: 5, actualProgress: 0, expectedDays: 24, actualDays: 0, workers: 0, notes: "" },
  { id: 6, name: "Interior Finishing", expectedProgress: 0, actualProgress: 0, expectedDays: 13, actualDays: 0, workers: 0, notes: "" },
  { id: 7, name: "Site Clearance & Handover", expectedProgress: 0, actualProgress: 0, expectedDays: 7, actualDays: 0, workers: 0, notes: "" },
];

const historicalProgress = [
  { week: "W1", expected: 5, actual: 4 },
  { week: "W2", expected: 10, actual: 9 },
  { week: "W3", expected: 16, actual: 14 },
  { week: "W4", expected: 22, actual: 20 },
  { week: "W5", expected: 28, actual: 26 },
  { week: "W6", expected: 34, actual: 30 },
  { week: "W7", expected: 40, actual: 36 },
  { week: "W8", expected: 46, actual: 42 },
  { week: "W9", expected: 52, actual: 47 },
  { week: "W10", expected: 58, actual: 52 },
  { week: "W11", expected: 64, actual: 57 },
  { week: "W12", expected: 70, actual: 65 },
  { week: "W13", expected: 75, actual: 70 },
  { week: "W14", expected: 80, actual: 74 },
];

export function ProjectMonitoring() {
  const [phases, setPhases] = useState<PhaseMonitor[]>(initialPhases);
  const [editId, setEditId] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [projectInfo, setProjectInfo] = useState({
    name: "Residential Complex – Phase 2",
    site: "Whitefield, Bengaluru",
    contractor: "Buildtech Construction Pvt. Ltd.",
    engineer: "Er. Rajesh Kumar",
    startDate: "2026-01-01",
    endDate: "2026-04-22",
    budget: "1,20,00,000",
  });

  const handleChange = (id: number, field: keyof PhaseMonitor, value: number | string) => {
    setPhases(phases.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleSave = () => {
    setSaved(true);
    setEditId(null);
    setTimeout(() => setSaved(false), 3000);
  };

  // Compute totals
  const totalExpected = Math.round(
    phases.reduce((s, p) => s + (p.expectedProgress * p.expectedDays), 0) /
    phases.reduce((s, p) => s + p.expectedDays, 0)
  );
  const totalActual = Math.round(
    phases.reduce((s, p) => s + (p.actualProgress * (p.expectedDays || 1)), 0) /
    phases.reduce((s, p) => s + p.expectedDays, 0)
  );
  const overallDelay = phases.reduce((s, p) => s + Math.max(0, p.actualDays - p.expectedDays), 0);
  const variance = totalActual - totalExpected;

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center">
            <Activity size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-slate-800" style={{ fontSize: "1.3rem", fontWeight: 700 }}>Real-Time Project Monitoring</h1>
            <p className="text-slate-500 text-sm">Track actual vs expected progress — update values based on site reports</p>
          </div>
        </div>
        <button onClick={handleSave}
          className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2.5 rounded-xl text-sm transition-all"
          style={{ fontWeight: 600 }}>
          <Save size={14} /> Save Progress
        </button>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center gap-2 text-green-700 text-sm">
          <CheckCircle size={16} /> Progress data saved successfully!
        </div>
      )}

      {/* Project Info */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
        <h2 className="text-slate-800 mb-4" style={{ fontSize: "0.95rem", fontWeight: 600 }}>Project Information</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {[
            { label: "Project Name", key: "name" },
            { label: "Site Location", key: "site" },
            { label: "Contractor", key: "contractor" },
            { label: "Site Engineer", key: "engineer" },
            { label: "Start Date", key: "startDate", type: "date" },
            { label: "End Date", key: "endDate", type: "date" },
            { label: "Total Budget (₹)", key: "budget" },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-slate-500 text-xs mb-1">{f.label}</label>
              <input
                type={f.type || "text"}
                value={(projectInfo as any)[f.key]}
                onChange={e => setProjectInfo({ ...projectInfo, [f.key]: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={16} className="text-orange-500" />
            </div>
            <span className="text-slate-500 text-xs">Expected Progress</span>
          </div>
          <p className="text-slate-800" style={{ fontSize: "1.8rem", fontWeight: 700 }}>{totalExpected}%</p>
          <div className="h-1.5 bg-slate-100 rounded-full mt-2">
            <div className="h-full bg-orange-400 rounded-full" style={{ width: `${totalExpected}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
              <Activity size={16} className="text-teal-500" />
            </div>
            <span className="text-slate-500 text-xs">Actual Progress</span>
          </div>
          <p className="text-slate-800" style={{ fontSize: "1.8rem", fontWeight: 700 }}>{totalActual}%</p>
          <div className="h-1.5 bg-slate-100 rounded-full mt-2">
            <div className="h-full bg-teal-500 rounded-full" style={{ width: `${totalActual}%` }} />
          </div>
        </div>

        <div className={`rounded-xl p-4 shadow-sm border ${variance < 0 ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}`}>
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${variance < 0 ? "bg-red-100" : "bg-green-100"}`}>
              {variance < 0 ? <TrendingDown size={16} className="text-red-500" /> : <TrendingUp size={16} className="text-green-500" />}
            </div>
            <span className="text-slate-500 text-xs">Schedule Variance</span>
          </div>
          <p className={`${variance < 0 ? "text-red-600" : "text-green-600"}`} style={{ fontSize: "1.8rem", fontWeight: 700 }}>
            {variance > 0 ? "+" : ""}{variance}%
          </p>
          <p className={`text-xs mt-1 ${variance < 0 ? "text-red-500" : "text-green-600"}`}>
            {variance < 0 ? "Behind Schedule" : "Ahead of Schedule"}
          </p>
        </div>

        <div className={`rounded-xl p-4 shadow-sm border ${overallDelay > 0 ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}`}>
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${overallDelay > 0 ? "bg-red-100" : "bg-green-100"}`}>
              <Clock size={16} className={overallDelay > 0 ? "text-red-500" : "text-green-500"} />
            </div>
            <span className="text-slate-500 text-xs">Total Delay</span>
          </div>
          <p className={`${overallDelay > 0 ? "text-red-600" : "text-green-600"}`} style={{ fontSize: "1.8rem", fontWeight: 700 }}>
            {overallDelay} days
          </p>
          <p className={`text-xs mt-1 ${overallDelay > 0 ? "text-red-500" : "text-green-600"}`}>
            {overallDelay > 0 ? "Delay Detected" : "On Schedule"}
          </p>
        </div>
      </div>

      {/* Line Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
        <h2 className="text-slate-800 mb-1" style={{ fontSize: "0.95rem", fontWeight: 600 }}>Weekly Progress Trend</h2>
        <p className="text-slate-400 text-xs mb-4">Expected vs Actual weekly completion %</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={historicalProgress}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="week" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} unit="%" domain={[0, 100]} />
            <Tooltip contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "12px" }}
              formatter={(v: number) => [`${v}%`]} />
            <ReferenceLine y={totalExpected} stroke="#f97316" strokeDasharray="4 4" label={{ value: "Current Expected", position: "right", fontSize: 10, fill: "#f97316" }} />
            <Line type="monotone" dataKey="expected" stroke="#f97316" strokeWidth={2} dot={false} name="Expected" />
            <Line type="monotone" dataKey="actual" stroke="#14b8a6" strokeWidth={2} dot={{ r: 3, fill: "#14b8a6" }} name="Actual" />
          </LineChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-500"><div className="w-3 h-0.5 bg-orange-400 rounded" /> Expected</div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500"><div className="w-3 h-0.5 bg-teal-500 rounded" /> Actual</div>
        </div>
      </div>

      {/* Phase-by-Phase Input Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-slate-800" style={{ fontSize: "0.95rem", fontWeight: 600 }}>Phase-wise Progress Update</h2>
            <p className="text-slate-400 text-xs">Click any cell to edit. Enter actual values from site reports.</p>
          </div>
          <BarChart2 size={18} className="text-teal-500" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                {["Phase", "Expected %", "Actual %", "Exp. Days", "Act. Days", "Delay", "Workers", "Status", "Notes"].map(h => (
                  <th key={h} className="text-left text-xs text-slate-500 px-3 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {phases.map(p => {
                const delay = Math.max(0, p.actualDays - p.expectedDays);
                const variance = p.actualProgress - p.expectedProgress;
                let status = "On Track";
                if (p.actualProgress === 0 && p.expectedProgress === 0) status = "Not Started";
                else if (p.actualProgress >= p.expectedProgress) status = "On Track";
                else if (variance >= -5) status = "Slight Delay";
                else status = "Behind";

                const statusColor = status === "On Track" ? "text-green-600 bg-green-50" :
                  status === "Not Started" ? "text-slate-400 bg-slate-50" :
                  status === "Slight Delay" ? "text-yellow-600 bg-yellow-50" :
                  "text-red-600 bg-red-50";

                return (
                  <tr key={p.id} className="hover:bg-slate-50/50">
                    <td className="px-3 py-2.5 text-xs text-slate-700 max-w-[150px]" style={{ fontWeight: 500 }}>{p.name}</td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-1">
                        <input type="number" min={0} max={100} value={p.expectedProgress}
                          onChange={e => handleChange(p.id, "expectedProgress", Math.min(100, parseInt(e.target.value) || 0))}
                          className="w-14 px-2 py-1 border border-slate-200 rounded-lg text-xs text-center bg-slate-50 focus:outline-none focus:ring-1 focus:ring-teal-500" />
                        <span className="text-slate-400 text-xs">%</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-1">
                        <input type="number" min={0} max={100} value={p.actualProgress}
                          onChange={e => handleChange(p.id, "actualProgress", Math.min(100, parseInt(e.target.value) || 0))}
                          className={`w-14 px-2 py-1 border rounded-lg text-xs text-center focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                            p.actualProgress < p.expectedProgress - 5 ? "border-red-300 bg-red-50 text-red-700" :
                            p.actualProgress >= p.expectedProgress ? "border-green-300 bg-green-50 text-green-700" :
                            "border-slate-200 bg-slate-50"
                          }`} />
                        <span className="text-slate-400 text-xs">%</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <input type="number" min={0} value={p.expectedDays}
                        onChange={e => handleChange(p.id, "expectedDays", parseInt(e.target.value) || 0)}
                        className="w-14 px-2 py-1 border border-slate-200 rounded-lg text-xs text-center bg-slate-50 focus:outline-none focus:ring-1 focus:ring-teal-500" />
                    </td>
                    <td className="px-3 py-2.5">
                      <input type="number" min={0} value={p.actualDays}
                        onChange={e => handleChange(p.id, "actualDays", parseInt(e.target.value) || 0)}
                        className={`w-14 px-2 py-1 border rounded-lg text-xs text-center focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                          delay > 0 ? "border-red-300 bg-red-50 text-red-700" : "border-slate-200 bg-slate-50"
                        }`} />
                    </td>
                    <td className="px-3 py-2.5">
                      <span className={`text-xs ${delay > 0 ? "text-red-600" : "text-green-600"}`} style={{ fontWeight: 600 }}>
                        {delay > 0 ? `+${delay}d` : "—"}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <input type="number" min={0} value={p.workers}
                        onChange={e => handleChange(p.id, "workers", parseInt(e.target.value) || 0)}
                        className="w-14 px-2 py-1 border border-slate-200 rounded-lg text-xs text-center bg-slate-50 focus:outline-none focus:ring-1 focus:ring-teal-500" />
                    </td>
                    <td className="px-3 py-2.5">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor}`} style={{ fontWeight: 500 }}>{status}</span>
                    </td>
                    <td className="px-3 py-2.5">
                      <input type="text" placeholder="Add note..." value={p.notes}
                        onChange={e => handleChange(p.id, "notes", e.target.value)}
                        className="w-28 px-2 py-1 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-teal-500" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Recommendations */}
      {overallDelay > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle size={18} className="text-orange-600" />
            <h3 className="text-slate-800" style={{ fontSize: "0.95rem", fontWeight: 600 }}>
              AI Delay Recovery Recommendations — {overallDelay} days behind
            </h3>
          </div>
          <div className="space-y-2">
            {[
              `Increase workforce by 15–20% on critical path phases to recover ${Math.ceil(overallDelay * 0.6)} days`,
              "Implement double-shift working (6am–10pm) for roofing and structural phases",
              "Use prefab/precast elements to reduce on-site work for finishing phases",
              "Fast-track MEP and finishing work in parallel instead of sequential execution",
              "Request weekly material delivery instead of fortnightly to avoid stock delays",
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white" style={{ fontSize: "10px", fontWeight: 700 }}>{i + 1}</span>
                </span>
                <p className="text-slate-700 text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
