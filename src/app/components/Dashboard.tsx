import { useNavigate } from "react-router";
import {
  DollarSign, Package, Calendar, FileSearch,
  AlertTriangle, Activity, TrendingUp, TrendingDown,
  Building2, Clock, CheckCircle, Users
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const progressData = [
  { month: "Oct", expected: 10, actual: 8 },
  { month: "Nov", expected: 25, actual: 22 },
  { month: "Dec", expected: 40, actual: 38 },
  { month: "Jan", expected: 55, actual: 50 },
  { month: "Feb", expected: 70, actual: 65 },
  { month: "Mar", expected: 85, actual: 79 },
];

const costData = [
  { phase: "Foundation", budget: 22, spent: 20.5 },
  { phase: "Structure", budget: 48, spent: 45 },
  { phase: "Roofing", budget: 18, spent: 16 },
  { phase: "Finishing", budget: 32, spent: 12 },
];

const stats = [
  {
    label: "Total Project Cost",
    value: "₹1.20 Cr",
    change: "+3.2%",
    positive: false,
    icon: DollarSign,
    color: "orange",
    bg: "bg-orange-50",
    iconBg: "bg-orange-500",
    sub: "Estimated budget",
  },
  {
    label: "Project Progress",
    value: "79%",
    change: "-6% vs plan",
    positive: false,
    icon: TrendingUp,
    color: "blue",
    bg: "bg-blue-50",
    iconBg: "bg-blue-500",
    sub: "Expected: 85%",
  },
  {
    label: "Active Workers",
    value: "142",
    change: "+8 this week",
    positive: true,
    icon: Users,
    color: "green",
    bg: "bg-green-50",
    iconBg: "bg-green-500",
    sub: "On-site personnel",
  },
  {
    label: "Days Remaining",
    value: "47",
    change: "6 days delayed",
    positive: false,
    icon: Clock,
    color: "red",
    bg: "bg-red-50",
    iconBg: "bg-red-500",
    sub: "Deadline: Apr 22, 2026",
  },
];

const quickActions = [
  { to: "/app/cost-estimation", label: "Cost Estimation", icon: DollarSign, desc: "Get AI cost breakdown in ₹", color: "bg-orange-500" },
  { to: "/app/material-optimization", label: "Material Plan", icon: Package, desc: "Optimize material usage", color: "bg-blue-500" },
  { to: "/app/schedule", label: "AI Schedule", icon: Calendar, desc: "Generate project timeline", color: "bg-green-500" },
  { to: "/app/blueprint", label: "Blueprint AI", icon: FileSearch, desc: "Upload & analyze designs", color: "bg-purple-500" },
  { to: "/app/risk-prediction", label: "Risk Alerts", icon: AlertTriangle, desc: "3 risks detected", color: "bg-red-500" },
  { to: "/app/monitoring", label: "Live Monitor", icon: Activity, desc: "Track project progress", color: "bg-teal-500" },
];

const recentRisks = [
  { risk: "Rainfall delays expected in July", severity: "High", status: "Active" },
  { risk: "Steel supply shortage – 3 weeks", severity: "Medium", status: "Monitoring" },
  { risk: "Labor shortage during Diwali season", severity: "Low", status: "Planned" },
];

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-5 lg:p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/20 rounded-full -translate-y-10 translate-x-10" />
        <div className="absolute bottom-0 right-20 w-24 h-24 bg-orange-500/10 rounded-full translate-y-8" />
        <div className="relative z-10">
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-white mb-1" style={{ fontSize: "1.4rem", fontWeight: 700 }}>
                Good Morning, Rajesh! 👋
              </h2>
              <p className="text-slate-300 text-sm">
                Residential Complex — Phase 2 | Site: Whitefield, Bengaluru
              </p>
            </div>
            <span className="flex items-center gap-1.5 bg-orange-500/20 text-orange-300 px-3 py-1.5 rounded-full text-sm border border-orange-500/30">
              <Building2 size={14} />
              Active Project
            </span>
          </div>
          <div className="flex flex-wrap gap-4 mt-4">
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-green-400" />
              <span className="text-slate-300 text-sm">Foundation ✓</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-green-400" />
              <span className="text-slate-300 text-sm">Structure ✓</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-orange-400" />
              <span className="text-slate-300 text-sm">Roofing – In Progress</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-slate-500" />
              <span className="text-slate-400 text-sm">Finishing – Pending</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 ${stat.iconBg} rounded-lg flex items-center justify-center`}>
                  <Icon size={18} className="text-white" />
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${stat.positive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                  {stat.positive ? <TrendingUp size={10} className="inline mr-0.5" /> : <TrendingDown size={10} className="inline mr-0.5" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-slate-500 text-xs mb-0.5">{stat.label}</p>
              <p className="text-slate-800" style={{ fontSize: "1.4rem", fontWeight: 700 }}>{stat.value}</p>
              <p className="text-slate-400 text-xs mt-0.5">{stat.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Progress Chart */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <h3 className="text-slate-800 mb-1" style={{ fontSize: "1rem", fontWeight: 600 }}>Project Progress Tracking</h3>
          <p className="text-slate-500 text-xs mb-4">Expected vs Actual completion %</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={progressData}>
              <defs>
                <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip
                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "12px" }}
                formatter={(val: number) => [`${val}%`]}
              />
              <Area type="monotone" dataKey="expected" stroke="#f97316" strokeWidth={2} fill="url(#colorExpected)" name="Expected" />
              <Area type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} fill="url(#colorActual)" name="Actual" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <div className="w-3 h-0.5 bg-orange-500 rounded" /> Expected
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <div className="w-3 h-0.5 bg-blue-500 rounded" /> Actual
            </div>
          </div>
        </div>

        {/* Cost Chart */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <h3 className="text-slate-800 mb-1" style={{ fontSize: "1rem", fontWeight: 600 }}>Phase-wise Cost (₹ Lakhs)</h3>
          <p className="text-slate-500 text-xs mb-4">Budget vs Spent per construction phase</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={costData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="phase" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} unit="L" />
              <Tooltip
                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "12px" }}
                formatter={(val: number) => [`₹${val}L`]}
              />
              <Bar dataKey="budget" fill="#fed7aa" radius={[4,4,0,0]} name="Budget" />
              <Bar dataKey="spent" fill="#f97316" radius={[4,4,0,0]} name="Spent" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <div className="w-3 h-3 bg-orange-200 rounded-sm" /> Budget
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <div className="w-3 h-3 bg-orange-500 rounded-sm" /> Spent
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-slate-800 mb-3" style={{ fontSize: "1rem", fontWeight: 600 }}>Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.to}
                onClick={() => navigate(action.to)}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-orange-200 transition-all text-left group"
              >
                <div className={`w-9 h-9 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon size={18} className="text-white" />
                </div>
                <p className="text-slate-800 text-sm mb-0.5" style={{ fontWeight: 600 }}>{action.label}</p>
                <p className="text-slate-400 text-xs">{action.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Risk Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <AlertTriangle size={18} className="text-orange-500" />
            <h3 className="text-slate-800" style={{ fontSize: "1rem", fontWeight: 600 }}>Active Risk Alerts</h3>
          </div>
          <button onClick={() => navigate("/app/risk-prediction")} className="text-orange-500 text-sm hover:underline">View all</button>
        </div>
        <div className="divide-y divide-slate-50">
          {recentRisks.map((r, i) => (
            <div key={i} className="flex items-center justify-between px-5 py-3">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  r.severity === "High" ? "bg-red-500" : r.severity === "Medium" ? "bg-orange-500" : "bg-yellow-500"
                }`} />
                <span className="text-slate-700 text-sm">{r.risk}</span>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  r.severity === "High" ? "bg-red-100 text-red-600" :
                  r.severity === "Medium" ? "bg-orange-100 text-orange-600" :
                  "bg-yellow-100 text-yellow-700"
                }`}>
                  {r.severity}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  r.status === "Active" ? "bg-red-50 text-red-500" :
                  r.status === "Monitoring" ? "bg-blue-50 text-blue-500" :
                  "bg-slate-100 text-slate-500"
                }`}>
                  {r.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
