import { useState } from "react";
import { DollarSign, Calculator, TrendingUp, Download, RefreshCw } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const COLORS = ["#f97316", "#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444"];

function formatINR(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

const projectTypes = ["Residential Building", "Commercial Complex", "Industrial Shed", "Apartment Block", "Villa", "Warehouse"];
const cities = ["Bengaluru", "Mumbai", "Delhi", "Chennai", "Hyderabad", "Pune", "Kolkata", "Ahmedabad"];
const soilTypes = ["Hard Rock", "Sandy Soil", "Clay Soil", "Alluvial Soil", "Loamy Soil"];
const qualityGrades = ["Economy (Basic)", "Standard", "Premium", "Luxury"];

export function CostEstimation() {
  const [form, setForm] = useState({
    projectType: "Residential Building",
    area: "",
    floors: "1",
    city: "Bengaluru",
    soilType: "Hard Rock",
    quality: "Standard",
    parkingSlots: "0",
    hasBasement: false,
    hasLift: false,
    hasSolar: false,
  });
  const [result, setResult] = useState<null | { breakdown: { label: string; amount: number }[]; total: number; perSqft: number }>(null);
  const [loading, setLoading] = useState(false);

  const compute = () => {
    const area = parseFloat(form.area) || 1000;
    const floors = parseInt(form.floors) || 1;
    const qualityMult = { "Economy (Basic)": 0.75, "Standard": 1, "Premium": 1.35, "Luxury": 1.8 }[form.quality] || 1;
    const cityMult: Record<string, number> = { Bengaluru: 1.15, Mumbai: 1.35, Delhi: 1.2, Chennai: 1.05, Hyderabad: 1.1, Pune: 1.1, Kolkata: 0.95, Ahmedabad: 1.0 };
    const cMult = cityMult[form.city] || 1;
    const soilMult = form.soilType === "Clay Soil" ? 1.15 : form.soilType === "Sandy Soil" ? 1.1 : 1;

    const baseCostPerSqft = 1800 * qualityMult * cMult * soilMult;
    const totalArea = area * floors;

    const civil = Math.round(totalArea * baseCostPerSqft * 0.45);
    const steel = Math.round(totalArea * baseCostPerSqft * 0.20);
    const finishingMat = Math.round(totalArea * baseCostPerSqft * 0.15);
    const labor = Math.round(totalArea * baseCostPerSqft * 0.12);
    const electrical = Math.round(totalArea * baseCostPerSqft * 0.05);
    const plumbing = Math.round(totalArea * baseCostPerSqft * 0.04);
    const misc = Math.round(totalArea * baseCostPerSqft * 0.02);
    const parking = parseInt(form.parkingSlots) * 150000;
    const basement = form.hasBasement ? Math.round(totalArea * 800) : 0;
    const lift = form.hasLift ? 450000 * floors : 0;
    const solar = form.hasSolar ? 250000 : 0;

    const total = civil + steel + finishingMat + labor + electrical + plumbing + misc + parking + basement + lift + solar;
    const breakdown = [
      { label: "Civil & Concrete", amount: civil },
      { label: "Steel & Structure", amount: steel },
      { label: "Finishing Materials", amount: finishingMat },
      { label: "Labour", amount: labor },
      { label: "Electrical", amount: electrical },
      { label: "Plumbing", amount: plumbing },
      { label: "Misc. & Contingency", amount: misc + parking + basement + lift + solar },
    ];

    return { breakdown, total, perSqft: Math.round(total / totalArea) };
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.area) return;
    setLoading(true);
    setTimeout(() => {
      setResult(compute());
      setLoading(false);
    }, 1800);
  };

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
          <DollarSign size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-slate-800" style={{ fontSize: "1.3rem", fontWeight: 700 }}>Smart Cost Estimation</h1>
          <p className="text-slate-500 text-sm">AI-powered construction cost breakdown in Indian Rupees (₹)</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <h2 className="text-slate-800 mb-4 flex items-center gap-2" style={{ fontSize: "1rem", fontWeight: 600 }}>
            <Calculator size={16} className="text-orange-500" /> Project Details
          </h2>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 text-xs mb-1">Project Type</label>
                <select value={form.projectType} onChange={e => setForm({ ...form, projectType: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  {projectTypes.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-slate-600 text-xs mb-1">City / Location</label>
                <select value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  {cities.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 text-xs mb-1">Built-up Area (sq.ft) *</label>
                <input type="number" placeholder="e.g. 2500" value={form.area}
                  onChange={e => setForm({ ...form, area: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required min={100} />
              </div>
              <div>
                <label className="block text-slate-600 text-xs mb-1">Number of Floors</label>
                <input type="number" min={1} max={30} value={form.floors}
                  onChange={e => setForm({ ...form, floors: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 text-xs mb-1">Soil Type</label>
                <select value={form.soilType} onChange={e => setForm({ ...form, soilType: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  {soilTypes.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-slate-600 text-xs mb-1">Quality Grade</label>
                <select value={form.quality} onChange={e => setForm({ ...form, quality: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  {qualityGrades.map(q => <option key={q}>{q}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-600 text-xs mb-1">Parking Slots</label>
              <input type="number" min={0} value={form.parkingSlots}
                onChange={e => setForm({ ...form, parkingSlots: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>

            <div className="flex flex-wrap gap-4">
              {[
                { key: "hasBasement", label: "Basement" },
                { key: "hasLift", label: "Elevator / Lift" },
                { key: "hasSolar", label: "Solar Panels" },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer text-sm text-slate-600">
                  <input type="checkbox" checked={(form as any)[key]}
                    onChange={e => setForm({ ...form, [key]: e.target.checked })}
                    className="w-4 h-4 accent-orange-500 rounded" />
                  {label}
                </label>
              ))}
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70"
              style={{ fontWeight: 600 }}>
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating AI Estimate...</>
              ) : (
                <><TrendingUp size={16} /> Generate AI Cost Estimate</>
              )}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {!result ? (
            <div className="bg-white rounded-xl shadow-sm border border-dashed border-slate-200 p-10 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-4">
                <Calculator size={32} className="text-orange-400" />
              </div>
              <p className="text-slate-700" style={{ fontWeight: 600 }}>Fill in your project details</p>
              <p className="text-slate-400 text-sm mt-1">AI will generate a detailed cost estimate in Indian Rupees</p>
            </div>
          ) : (
            <>
              {/* Total Cost */}
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-5 text-white">
                <p className="text-orange-200 text-sm mb-1">Total Estimated Cost</p>
                <p className="text-white mb-1" style={{ fontSize: "2rem", fontWeight: 700 }}>{formatINR(result.total)}</p>
                <p className="text-orange-200 text-sm">₹{result.perSqft.toLocaleString("en-IN")} per sq.ft</p>
                <div className="flex gap-3 mt-3">
                  <button className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg text-xs transition-all">
                    <Download size={12} /> Download Report
                  </button>
                  <button onClick={() => { setResult(null); }} className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg text-xs transition-all">
                    <RefreshCw size={12} /> Recalculate
                  </button>
                </div>
              </div>

              {/* Pie Chart */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                <h3 className="text-slate-800 mb-3" style={{ fontSize: "0.9rem", fontWeight: 600 }}>Cost Distribution</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={result.breakdown} dataKey="amount" nameKey="label" cx="50%" cy="50%" outerRadius={70} innerRadius={35}>
                      {result.breakdown.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(val: number) => formatINR(val)} contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "12px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Breakdown Table */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
                <h3 className="text-slate-800 mb-3" style={{ fontSize: "0.9rem", fontWeight: 600 }}>Detailed Breakdown</h3>
                <div className="space-y-2">
                  {result.breakdown.map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                        <span className="text-slate-600 text-sm">{item.label}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-800 text-sm" style={{ fontWeight: 600 }}>{formatINR(item.amount)}</span>
                        <span className="text-slate-400 text-xs ml-2">({Math.round(item.amount / result.total * 100)}%)</span>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-2">
                    <span className="text-slate-800" style={{ fontWeight: 700 }}>Total</span>
                    <span className="text-orange-600" style={{ fontWeight: 700, fontSize: "1rem" }}>{formatINR(result.total)}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "GST Applicable", value: "18% on Services", desc: "Government tax on construction services", color: "bg-blue-50", icon: "🏛️" },
          { title: "Contingency Budget", value: "5–10% Extra", desc: "Always keep buffer for unforeseen costs", color: "bg-amber-50", icon: "🛡️" },
          { title: "Approval Costs", value: "₹50K–₹2L", desc: "Municipal plan approvals & permits", color: "bg-green-50", icon: "📋" },
        ].map(c => (
          <div key={c.title} className={`${c.color} rounded-xl p-4 border border-slate-100`}>
            <span className="text-2xl">{c.icon}</span>
            <p className="text-slate-800 mt-2 text-sm" style={{ fontWeight: 600 }}>{c.title}</p>
            <p className="text-orange-600 text-sm" style={{ fontWeight: 700 }}>{c.value}</p>
            <p className="text-slate-500 text-xs mt-0.5">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
