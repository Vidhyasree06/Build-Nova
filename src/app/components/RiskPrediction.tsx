import { useState } from "react";
import { AlertTriangle, Zap, Shield, TrendingDown, RefreshCw, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";

type Risk = {
  id: number;
  category: string;
  risk: string;
  probability: number;
  impact: "Critical" | "High" | "Medium" | "Low";
  period: string;
  mitigation: string;
  status: "Active" | "Monitoring" | "Mitigated";
  icon: string;
};

const riskData: Risk[] = [
  {
    id: 1, category: "Weather", risk: "Heavy Rainfall & Flooding during Monsoon Season",
    probability: 85, impact: "Critical", period: "June – September 2026",
    mitigation: "Pre-pour waterproofing, schedule slab casting before June, keep drainage channels clear, use pre-cast elements where possible",
    status: "Active", icon: "🌧️",
  },
  {
    id: 2, category: "Supply Chain", risk: "Steel (TMT) Supply Shortage due to Global Demand Spike",
    probability: 65, impact: "High", period: "March – May 2026",
    mitigation: "Pre-order 30% extra stock before April. Identify 2 alternative suppliers. Consider scrap recycling for non-structural use.",
    status: "Active", icon: "🔩",
  },
  {
    id: 3, category: "Labour", risk: "Labour Availability Dip during Festival Season (Diwali/Eid)",
    probability: 90, impact: "Medium", period: "October – November 2026",
    mitigation: "Plan non-critical work for festival weeks. Offer incentive bonus to retain skilled workers. Hire from neighboring states.",
    status: "Monitoring", icon: "👷",
  },
  {
    id: 4, category: "Financial", risk: "Material Price Escalation beyond 15% of Budget",
    probability: 55, impact: "High", period: "Ongoing",
    mitigation: "Lock material prices with suppliers for 6 months via purchase agreements. Monitor RBI inflation index monthly.",
    status: "Monitoring", icon: "💰",
  },
  {
    id: 5, category: "Technical", risk: "Soil Bearing Capacity Lower than Test Report",
    probability: 30, impact: "Critical", period: "Foundation Phase",
    mitigation: "Conduct plate load test & Borehole test at multiple points. Design foundation with 1.5× safety factor. Engage geotechnical expert.",
    status: "Mitigated", icon: "🏔️",
  },
  {
    id: 6, category: "Regulatory", risk: "Municipal Approval Delays for Floor Plan Modification",
    probability: 45, impact: "Medium", period: "Any Phase",
    mitigation: "Submit all drawings in advance. Appoint a local architect/liaison for approval follow-up. Keep buffer time in schedule.",
    status: "Monitoring", icon: "📋",
  },
  {
    id: 7, category: "Safety", risk: "On-site Accident Risk (Heights, Equipment)",
    probability: 40, impact: "Critical", period: "Structure Phase",
    mitigation: "Enforce PPE (helmets, harnesses). Daily safety toolbox meetings. Third-party safety audit every 2 weeks. Install fall protection nets.",
    status: "Active", icon: "⛑️",
  },
];

const categoryRisk = [
  { category: "Weather", score: 85 },
  { category: "Supply Chain", score: 65 },
  { category: "Labour", score: 72 },
  { category: "Financial", score: 55 },
  { category: "Technical", score: 30 },
  { category: "Regulatory", score: 45 },
  { category: "Safety", score: 40 },
];

const radarData = categoryRisk.map(c => ({ subject: c.category, value: c.score, fullMark: 100 }));

const impactConfig = {
  Critical: { bg: "bg-red-100", text: "text-red-700", border: "border-red-200", dot: "bg-red-500" },
  High: { bg: "bg-orange-100", text: "text-orange-700", border: "border-orange-200", dot: "bg-orange-500" },
  Medium: { bg: "bg-yellow-100", text: "text-yellow-700", border: "border-yellow-200", dot: "bg-yellow-500" },
  Low: { bg: "bg-green-100", text: "text-green-700", border: "border-green-200", dot: "bg-green-500" },
};

const statusConfig = {
  Active: { bg: "bg-red-100", text: "text-red-600" },
  Monitoring: { bg: "bg-blue-100", text: "text-blue-600" },
  Mitigated: { bg: "bg-green-100", text: "text-green-700" },
};

export function RiskPrediction() {
  const [selectedRisk, setSelectedRisk] = useState<Risk | null>(null);
  const [filterImpact, setFilterImpact] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [loading, setLoading] = useState(false);
  const [refreshed, setRefreshed] = useState(false);

  const filtered = riskData.filter(r =>
    (filterImpact === "All" || r.impact === filterImpact) &&
    (filterStatus === "All" || r.status === filterStatus)
  );

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setRefreshed(true); }, 1500);
  };

  const activeCount = riskData.filter(r => r.status === "Active").length;
  const criticalCount = riskData.filter(r => r.impact === "Critical").length;
  const avgProb = Math.round(riskData.reduce((s, r) => s + r.probability, 0) / riskData.length);

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
            <AlertTriangle size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-slate-800" style={{ fontSize: "1.3rem", fontWeight: 700 }}>Construction Risk Prediction</h1>
            <p className="text-slate-500 text-sm">AI predicts & monitors risks before they impact your project</p>
          </div>
        </div>
        <button onClick={handleRefresh} disabled={loading}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm transition-all disabled:opacity-70"
          style={{ fontWeight: 600 }}>
          {loading
            ? <><div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analyzing...</>
            : <><RefreshCw size={14} /> Re-analyze Risks</>}
        </button>
      </div>

      {refreshed && (
        <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center gap-2 text-green-700 text-sm">
          <CheckCircle size={16} /> AI analysis complete — 7 risks identified and prioritized.
        </div>
      )}

      {/* Risk Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Risks", value: riskData.length, color: "bg-slate-800", icon: "⚠️" },
          { label: "Active Risks", value: activeCount, color: "bg-red-500", icon: "🔴" },
          { label: "Critical Risks", value: criticalCount, color: "bg-orange-500", icon: "💥" },
          { label: "Avg. Probability", value: `${avgProb}%`, color: "bg-blue-500", icon: "📊" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
            <span className="text-2xl">{s.icon}</span>
            <p className="text-slate-800 mt-2" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{s.value}</p>
            <p className="text-slate-500 text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <h3 className="text-slate-800 mb-4" style={{ fontSize: "0.95rem", fontWeight: 600 }}>Risk Probability by Category (%)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={categoryRisk} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: "#94a3b8" }} domain={[0, 100]} unit="%" axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="category" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "none", fontSize: "12px" }} formatter={(v: number) => [`${v}%`]} />
              <Bar dataKey="score" fill="#ef4444" radius={[0, 4, 4, 0]}
                label={{ position: "right", fontSize: 10, fill: "#64748b", formatter: (v: number) => `${v}%` }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <h3 className="text-slate-800 mb-4" style={{ fontSize: "0.95rem", fontWeight: 600 }}>Risk Radar — Category Overview</h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#64748b" }} />
              <Radar dataKey="value" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "none", fontSize: "12px" }} formatter={(v: number) => [`${v}%`]} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="flex gap-2 items-center">
          <span className="text-slate-500 text-xs">Impact:</span>
          {["All", "Critical", "High", "Medium", "Low"].map(f => (
            <button key={f} onClick={() => setFilterImpact(f)}
              className={`px-3 py-1 rounded-full text-xs transition-all ${filterImpact === f ? "bg-red-500 text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-red-300"}`}
              style={{ fontWeight: filterImpact === f ? 600 : 400 }}>
              {f}
            </button>
          ))}
        </div>
        <div className="flex gap-2 items-center">
          <span className="text-slate-500 text-xs">Status:</span>
          {["All", "Active", "Monitoring", "Mitigated"].map(f => (
            <button key={f} onClick={() => setFilterStatus(f)}
              className={`px-3 py-1 rounded-full text-xs transition-all ${filterStatus === f ? "bg-slate-800 text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-slate-400"}`}
              style={{ fontWeight: filterStatus === f ? 600 : 400 }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Risk Cards */}
      <div className="space-y-3">
        {filtered.map(risk => {
          const ic = impactConfig[risk.impact];
          const sc = statusConfig[risk.status];
          const isExpanded = selectedRisk?.id === risk.id;
          return (
            <div key={risk.id}
              className={`bg-white rounded-xl shadow-sm border transition-all cursor-pointer ${isExpanded ? `${ic.border} border` : "border-slate-100 hover:border-slate-200"}`}
              onClick={() => setSelectedRisk(isExpanded ? null : risk)}>
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">{risk.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-slate-400 text-xs bg-slate-100 px-2 py-0.5 rounded-full">{risk.category}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${ic.bg} ${ic.text}`}>{risk.impact}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>{risk.status}</span>
                    </div>
                    <p className="text-slate-800 text-sm" style={{ fontWeight: 600 }}>{risk.risk}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex-1">
                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                          <span>Probability</span>
                          <span style={{ fontWeight: 600 }}>{risk.probability}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all"
                            style={{
                              width: `${risk.probability}%`,
                              background: risk.probability >= 75 ? "#ef4444" : risk.probability >= 50 ? "#f97316" : "#eab308"
                            }} />
                        </div>
                      </div>
                      <span className="text-slate-400 text-xs flex-shrink-0">📅 {risk.period}</span>
                    </div>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className={`px-4 pb-4 pt-0 border-t ${ic.border} mt-1`}>
                  <div className="flex items-start gap-2 mt-3">
                    <Shield size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-700 text-xs mb-1" style={{ fontWeight: 600 }}>AI Mitigation Strategy</p>
                      <p className="text-slate-600 text-sm">{risk.mitigation}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-10 text-slate-400 text-sm">No risks match your filter criteria.</div>
      )}
    </div>
  );
}
