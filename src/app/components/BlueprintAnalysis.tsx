import { useState, useRef } from "react";
import { FileSearch, Upload, Zap, Layers, Ruler, Package, AlertCircle, CheckCircle } from "lucide-react";

const BLUEPRINT_IMG = "https://images.unsplash.com/photo-1721244653693-1d13e68b66c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBibHVlcHJpbnQlMjBhcmNoaXRlY3R1cmFsJTIwcGxhbnxlbnwxfHx8fDE3NzI3ODgzMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

type AnalysisResult = {
  rooms: { name: string; area: string; dimensions: string; type: string }[];
  structural: { element: string; count: number; material: string; specification: string }[];
  materials: { name: string; quantity: string; unit: string; cost: string }[];
  insights: string[];
  totalArea: string;
  plotArea: string;
  floors: number;
  efficiency: number;
};

const mockAnalysis: AnalysisResult = {
  totalArea: "2,850 sq.ft",
  plotArea: "40' × 60' = 2,400 sq.ft",
  floors: 2,
  efficiency: 88,
  rooms: [
    { name: "Master Bedroom", area: "180 sq.ft", dimensions: "15' × 12'", type: "Bedroom" },
    { name: "Bedroom 2", area: "144 sq.ft", dimensions: "12' × 12'", type: "Bedroom" },
    { name: "Bedroom 3", area: "120 sq.ft", dimensions: "12' × 10'", type: "Bedroom" },
    { name: "Living Room", area: "300 sq.ft", dimensions: "20' × 15'", type: "Living" },
    { name: "Dining Area", area: "150 sq.ft", dimensions: "15' × 10'", type: "Dining" },
    { name: "Kitchen", area: "120 sq.ft", dimensions: "12' × 10'", type: "Utility" },
    { name: "Master Bathroom", area: "72 sq.ft", dimensions: "9' × 8'", type: "Bathroom" },
    { name: "Common Bathroom (×2)", area: "100 sq.ft", dimensions: "10' × 5' each", type: "Bathroom" },
    { name: "Balcony (×2)", area: "80 sq.ft", dimensions: "10' × 4' each", type: "Outdoor" },
    { name: "Utility / Storeroom", area: "60 sq.ft", dimensions: "10' × 6'", type: "Utility" },
    { name: "Staircase", area: "80 sq.ft", dimensions: "8' × 10'", type: "Circulation" },
  ],
  structural: [
    { element: "Columns (RCC)", count: 16, material: "M25 Concrete + Fe500 TMT", specification: "300mm × 300mm" },
    { element: "Beams (Main)", count: 24, material: "M25 Concrete", specification: "230mm × 450mm" },
    { element: "Slabs (RCC)", count: 2, material: "M20 Concrete", specification: "125mm thick" },
    { element: "Load-bearing Walls", count: 8, material: "6\" Solid Brick", specification: "230mm thick" },
    { element: "Partition Walls", count: 12, material: "4\" Hollow Brick", specification: "115mm thick" },
    { element: "Staircases", count: 1, material: "RCC", specification: "1.2m wide, 10 steps/flight" },
    { element: "Lintels", count: 28, material: "RCC", specification: "230mm × 150mm" },
  ],
  materials: [
    { name: "Cement OPC 53", quantity: "820", unit: "Bags", cost: "₹3.44 L" },
    { name: "TMT Steel Bars", quantity: "12,400", unit: "KG", cost: "₹8.93 L" },
    { name: "River / M-Sand", quantity: "3,200", unit: "CFT", cost: "₹1.76 L" },
    { name: "Crushed Aggregate", quantity: "5,100", unit: "CFT", cost: "₹2.45 L" },
    { name: "Bricks (Class A)", quantity: "24,200", unit: "Nos", cost: "₹1.94 L" },
    { name: "Shuttering Plywood", quantity: "145", unit: "Sheets", cost: "₹2.61 L" },
  ],
  insights: [
    "Optimal room layout detected — circulation path reduces wasted corridor space by 18%",
    "Structural column grid (5m × 4m) follows IS 456 standards — safe for G+2 construction",
    "Natural ventilation: 7 out of 9 rooms have cross-ventilation openings — excellent design",
    "Master bedroom faces East — optimal for morning sunlight as per Vastu principles",
    "Kitchen-to-dining adjacency ratio is optimal — reduces service path by 40%",
    "Staircase width (1.2m) meets National Building Code (NBC) requirements",
  ],
};

export function BlueprintAnalysis() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState("rooms");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleAnalyze = () => {
    setLoading(true);
    setTimeout(() => {
      setResult(mockAnalysis);
      setLoading(false);
    }, 2500);
  };

  const roomTypeColors: Record<string, string> = {
    Bedroom: "bg-blue-100 text-blue-700",
    Living: "bg-green-100 text-green-700",
    Dining: "bg-amber-100 text-amber-700",
    Bathroom: "bg-cyan-100 text-cyan-700",
    Utility: "bg-slate-100 text-slate-600",
    Outdoor: "bg-teal-100 text-teal-700",
    Circulation: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
          <FileSearch size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-slate-800" style={{ fontSize: "1.3rem", fontWeight: 700 }}>Blueprint & Design Analysis</h1>
          <p className="text-slate-500 text-sm">Upload your construction blueprint — AI extracts dimensions, materials & structural insights</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Upload Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <h2 className="text-slate-800 mb-4" style={{ fontSize: "1rem", fontWeight: 600 }}>Upload Blueprint</h2>

          {/* Drop Zone */}
          <div
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
              dragging ? "border-purple-400 bg-purple-50" : "border-slate-200 hover:border-purple-300 hover:bg-purple-50/50"
            }`}
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <input ref={fileRef} type="file" accept="image/*,.pdf" className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
            
            {preview ? (
              <div className="space-y-2">
                <img src={preview} alt="Blueprint" className="max-h-40 mx-auto rounded-lg object-contain" />
                <p className="text-slate-600 text-sm" style={{ fontWeight: 500 }}>{file?.name}</p>
                <p className="text-slate-400 text-xs">{file ? `${(file.size / 1024).toFixed(1)} KB` : ""}</p>
              </div>
            ) : (
              <>
                <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Upload size={28} className="text-purple-400" />
                </div>
                <p className="text-slate-700 text-sm" style={{ fontWeight: 600 }}>Drop your blueprint here</p>
                <p className="text-slate-400 text-xs mt-1">Supports PNG, JPG, PDF · Max 20MB</p>
              </>
            )}
          </div>

          {/* Sample Blueprint */}
          <div className="mt-4">
            <p className="text-slate-500 text-xs mb-2">Or use sample blueprint:</p>
            <div
              className="border border-slate-200 rounded-xl overflow-hidden cursor-pointer hover:border-purple-300 transition-all"
              onClick={() => { setPreview(BLUEPRINT_IMG); setFile(null); setResult(null); }}
            >
              <img src={BLUEPRINT_IMG} alt="Sample blueprint" className="w-full h-32 object-cover" />
              <div className="px-3 py-2 bg-slate-50">
                <p className="text-slate-600 text-xs" style={{ fontWeight: 500 }}>Sample: Residential 2BHK Blueprint</p>
              </div>
            </div>
          </div>

          {preview && !result && (
            <button onClick={handleAnalyze} disabled={loading}
              className="w-full mt-4 bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-70 transition-all"
              style={{ fontWeight: 600 }}>
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> AI Analyzing Blueprint...</>
              ) : (
                <><Zap size={16} /> Analyze with AI</>
              )}
            </button>
          )}

          {/* AI Features */}
          <div className="mt-4 space-y-2">
            {[
              { icon: Ruler, label: "Room Dimensions", desc: "Auto-extract all room sizes" },
              { icon: Layers, label: "Structural Elements", desc: "Detect columns, beams, slabs" },
              { icon: Package, label: "Material Quantities", desc: "Calculate required materials" },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-3 p-2 rounded-lg bg-slate-50">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Icon size={14} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-slate-700 text-xs" style={{ fontWeight: 600 }}>{label}</p>
                  <p className="text-slate-400 text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        <div>
          {!result ? (
            <div className="bg-white rounded-xl shadow-sm border border-dashed border-slate-200 p-10 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mb-4">
                <FileSearch size={32} className="text-purple-400" />
              </div>
              <p className="text-slate-700" style={{ fontWeight: 600 }}>Upload a blueprint to analyze</p>
              <p className="text-slate-400 text-sm mt-1">AI will extract room dimensions, structural elements, and material quantities</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Summary */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Total Built-up Area", value: result.totalArea, icon: "📐" },
                  { label: "Plot Area", value: result.plotArea, icon: "🏗️" },
                  { label: "Number of Floors", value: `${result.floors} Floors (G+${result.floors - 1})`, icon: "🏢" },
                  { label: "Space Efficiency", value: `${result.efficiency}%`, icon: "✅" },
                ].map(s => (
                  <div key={s.label} className="bg-white rounded-xl p-3 shadow-sm border border-slate-100">
                    <span className="text-xl">{s.icon}</span>
                    <p className="text-slate-800 text-sm mt-1" style={{ fontWeight: 700 }}>{s.value}</p>
                    <p className="text-slate-400 text-xs">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="flex border-b border-slate-100 overflow-x-auto">
                  {["rooms", "structural", "materials", "insights"].map(t => (
                    <button key={t} onClick={() => setActiveTab(t)}
                      className={`px-4 py-3 text-xs capitalize whitespace-nowrap transition-all ${activeTab === t ? "border-b-2 border-purple-500 text-purple-600" : "text-slate-500 hover:text-slate-700"}`}
                      style={{ fontWeight: activeTab === t ? 600 : 400 }}>
                      {t === "rooms" ? "Room Dimensions" : t === "structural" ? "Structural Elements" : t === "materials" ? "Material Quantities" : "AI Insights"}
                    </button>
                  ))}
                </div>

                <div className="p-4 max-h-80 overflow-y-auto">
                  {activeTab === "rooms" && (
                    <div className="space-y-2">
                      {result.rooms.map((r, i) => (
                        <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                          <div className="flex items-center gap-2">
                            <span className={`text-xs px-2 py-0.5 rounded-full ${roomTypeColors[r.type] || "bg-slate-100 text-slate-600"}`}>{r.type}</span>
                            <span className="text-slate-700 text-sm" style={{ fontWeight: 500 }}>{r.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-slate-800 text-xs" style={{ fontWeight: 600 }}>{r.area}</p>
                            <p className="text-slate-400 text-xs">{r.dimensions}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === "structural" && (
                    <div className="space-y-2">
                      {result.structural.map((s, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                          <div className="flex justify-between mb-0.5">
                            <span className="text-slate-800 text-sm" style={{ fontWeight: 600 }}>{s.element}</span>
                            <span className="bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full">×{s.count}</span>
                          </div>
                          <p className="text-slate-500 text-xs">{s.material} · {s.specification}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === "materials" && (
                    <div className="space-y-2">
                      {result.materials.map((m, i) => (
                        <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50">
                          <div>
                            <p className="text-slate-800 text-sm" style={{ fontWeight: 500 }}>{m.name}</p>
                            <p className="text-slate-400 text-xs">{m.quantity} {m.unit}</p>
                          </div>
                          <span className="text-green-600 text-sm" style={{ fontWeight: 700 }}>{m.cost}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === "insights" && (
                    <div className="space-y-2">
                      {result.insights.map((tip, i) => (
                        <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-green-50">
                          <CheckCircle size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                          <p className="text-slate-700 text-sm">{tip}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
