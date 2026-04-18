import { useState } from "react";
import { Package, Zap, TrendingDown, AlertCircle, CheckCircle2, RefreshCw } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from "recharts";

function formatINR(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

type MaterialResult = {
  materials: {
    name: string;
    unit: string;
    qty: number;
    unitCost: number;
    total: number;
    waste: number;
    optimized: number;
    savings: number;
    availability: "High" | "Medium" | "Low";
    tip: string;
  }[];
  totalOriginal: number;
  totalOptimized: number;
  totalSavings: number;
};

export function MaterialOptimization() {
  const [form, setForm] = useState({
    area: "",
    floors: "1",
    projectType: "Residential Building",
    quality: "Standard",
    structure: "RCC Frame",
  });
  const [result, setResult] = useState<MaterialResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("table");

  const compute = (): MaterialResult => {
    const area = parseFloat(form.area) || 1000;
    const floors = parseInt(form.floors) || 1;
    const totalArea = area * floors;
    const qm = { Standard: 1, "Economy (Basic)": 0.8, Premium: 1.3, Luxury: 1.6 }[form.quality] || 1;

    const mats = [
      { name: "Cement (OPC 53)", unit: "Bags (50kg)", qty: Math.round(totalArea * 0.42 * qm), unitCost: 420, waste: 8, tip: "Buy in batches of 50+ bags for discount. Use PPC cement for slabs to reduce cost.", availability: "High" as const },
      { name: "River Sand", unit: "CFT", qty: Math.round(totalArea * 1.1 * qm), unitCost: 55, waste: 12, tip: "Use M-sand (manufactured sand) as substitute — 20% cheaper & eco-friendly.", availability: "Medium" as const },
      { name: "Crushed Stone Aggregate", unit: "CFT", qty: Math.round(totalArea * 1.8 * qm), unitCost: 48, waste: 10, tip: "Order exact quantity. Excess aggregate increases waste. Use 20mm for columns.", availability: "High" as const },
      { name: "Steel TMT Bars (Fe500)", unit: "KG", qty: Math.round(totalArea * 4.5 * qm), unitCost: 72, waste: 5, tip: "Order cut-to-length to reduce scrap by 5%. Buy from SAIL or JSW for quality.", availability: "Medium" as const },
      { name: "Red Bricks (Class A)", unit: "Nos", qty: Math.round(totalArea * 8.5 * qm), unitCost: 8, waste: 15, tip: "Use AAC blocks instead — 40% lighter, better insulation, reduces mortar by 60%.", availability: "High" as const },
      { name: "Plywood (Commercial)", unit: "Sheets", qty: Math.round(totalArea * 0.05 * qm), unitCost: 1800, waste: 10, tip: "Reuse shuttering plywood 4–6 times to reduce overall cost.", availability: "High" as const },
      { name: "Electrical Copper Wire", unit: "Meters", qty: Math.round(totalArea * 3 * qm), unitCost: 65, waste: 5, tip: "Use ISI-marked wires. Plan wiring routes before plastering to avoid rework.", availability: "High" as const },
      { name: "Plumbing CPVC Pipes", unit: "Meters", qty: Math.round(totalArea * 0.8 * qm), unitCost: 95, waste: 8, tip: "Plan plumbing layout to minimize bends. CPVC is more durable than GI pipes.", availability: "Medium" as const },
    ];

    const materials = mats.map(m => {
      const total = m.qty * m.unitCost;
      const wasteAmt = Math.round(m.waste / 100 * total);
      const optimized = total - Math.round(wasteAmt * 0.6);
      return { ...m, total, optimized, savings: total - optimized };
    });

    const totalOriginal = materials.reduce((s, m) => s + m.total, 0);
    const totalOptimized = materials.reduce((s, m) => s + m.optimized, 0);
    return { materials, totalOriginal, totalOptimized, totalSavings: totalOriginal - totalOptimized };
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

  const radarData = result
    ? result.materials.slice(0, 6).map(m => ({
        subject: m.name.split(" ")[0],
        original: 100,
        optimized: Math.round(m.optimized / m.total * 100),
      }))
    : [];

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
          <Package size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-slate-800" style={{ fontSize: "1.3rem", fontWeight: 700 }}>Material Optimization</h1>
          <p className="text-slate-500 text-sm">AI-powered material quantity & cost optimization for your project</p>
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
        <form onSubmit={handleGenerate}>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
            <div>
              <label className="block text-slate-600 text-xs mb-1">Built-up Area (sq.ft)*</label>
              <input type="number" placeholder="2500" value={form.area}
                onChange={e => setForm({ ...form, area: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required />
            </div>
            <div>
              <label className="block text-slate-600 text-xs mb-1">Floors</label>
              <input type="number" min={1} value={form.floors} onChange={e => setForm({ ...form, floors: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-slate-600 text-xs mb-1">Project Type</label>
              <select value={form.projectType} onChange={e => setForm({ ...form, projectType: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Residential Building", "Commercial", "Industrial", "Villa"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-slate-600 text-xs mb-1">Quality Grade</label>
              <select value={form.quality} onChange={e => setForm({ ...form, quality: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["Economy (Basic)", "Standard", "Premium", "Luxury"].map(q => <option key={q}>{q}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-slate-600 text-xs mb-1">Structure Type</label>
              <select value={form.structure} onChange={e => setForm({ ...form, structure: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                {["RCC Frame", "Load Bearing", "Steel Frame", "Prefab"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 disabled:opacity-70"
            style={{ fontWeight: 600 }}>
            {loading
              ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Optimizing...</>
              : <><Zap size={16} /> Generate Material Plan</>}
          </button>
        </form>
      </div>

      {result && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Original Cost", value: formatINR(result.totalOriginal), color: "text-slate-700", bg: "bg-slate-50" },
              { label: "Optimized Cost", value: formatINR(result.totalOptimized), color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Total Savings", value: formatINR(result.totalSavings), color: "text-green-600", bg: "bg-green-50" },
            ].map(c => (
              <div key={c.label} className={`${c.bg} rounded-xl p-4 border border-slate-100`}>
                <p className="text-slate-500 text-xs mb-1">{c.label}</p>
                <p className={`${c.color} text-xl`} style={{ fontWeight: 700 }}>{c.value}</p>
                {c.label === "Total Savings" && (
                  <p className="text-green-500 text-xs mt-0.5">
                    {Math.round(result.totalSavings / result.totalOriginal * 100)}% reduction
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="flex border-b border-slate-100">
              {["table", "chart"].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-5 py-3 text-sm capitalize transition-all ${activeTab === tab ? "border-b-2 border-blue-500 text-blue-600" : "text-slate-500 hover:text-slate-700"}`}
                  style={{ fontWeight: activeTab === tab ? 600 : 400 }}>
                  {tab === "table" ? "Material Table" : "Optimization Radar"}
                </button>
              ))}
            </div>

            {activeTab === "table" ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      {["Material", "Qty", "Unit", "Rate/Unit", "Original Cost", "Optimized Cost", "Savings", "Availability", "AI Tip"].map(h => (
                        <th key={h} className="text-left text-xs text-slate-500 px-4 py-3 whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {result.materials.map((m, i) => (
                      <tr key={i} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 text-sm text-slate-800 whitespace-nowrap" style={{ fontWeight: 500 }}>{m.name}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{m.qty.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3 text-xs text-slate-400">{m.unit}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">₹{m.unitCost}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{formatINR(m.total)}</td>
                        <td className="px-4 py-3 text-sm text-blue-600" style={{ fontWeight: 600 }}>{formatINR(m.optimized)}</td>
                        <td className="px-4 py-3 text-sm text-green-600" style={{ fontWeight: 600 }}>-{formatINR(m.savings)}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            m.availability === "High" ? "bg-green-100 text-green-700" :
                            m.availability === "Medium" ? "bg-yellow-100 text-yellow-700" :
                            "bg-red-100 text-red-600"
                          }`}>{m.availability}</span>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500 max-w-[200px]">{m.tip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-5">
                <p className="text-slate-500 text-sm mb-4 text-center">Cost efficiency after AI optimization (lower = more savings)</p>
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Radar name="Original" dataKey="original" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.15} />
                    <Radar name="Optimized" dataKey="optimized" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} />
                    <Tooltip contentStyle={{ borderRadius: "8px", border: "none", fontSize: "12px" }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* AI Recommendations */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 size={18} className="text-blue-600" />
              <h3 className="text-slate-800" style={{ fontSize: "0.95rem", fontWeight: 600 }}>AI Material Optimization Recommendations</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                "Replace river sand with M-Sand to save ₹15,000+ and reduce environmental impact",
                "Switch from clay bricks to AAC blocks — lighter, stronger, and 30% cost savings on masonry",
                "Buy TMT steel in bulk from SAIL/JSW dealers for 5–8% discount on rates",
                "Reuse shuttering plywood 4–6 times to reduce formwork cost by 60%",
                "Use ready-mix concrete (RMC) for slabs to reduce wastage and improve quality",
                "Opt for ISI-certified materials only — avoid substandard products that increase maintenance costs",
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white" style={{ fontSize: "10px", fontWeight: 700 }}>{i + 1}</span>
                  </div>
                  <p className="text-slate-600 text-sm">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {!result && (
        <div className="bg-white rounded-xl shadow-sm border border-dashed border-slate-200 p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
            <Package size={32} className="text-blue-400" />
          </div>
          <p className="text-slate-700" style={{ fontWeight: 600 }}>Enter project details above</p>
          <p className="text-slate-400 text-sm mt-1">AI will generate an optimized material list with cost savings in ₹</p>
        </div>
      )}
    </div>
  );
}
