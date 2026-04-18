import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router";
import {
  HardHat, LayoutDashboard, DollarSign, Package,
  Calendar, FileSearch, AlertTriangle, Activity,
  Phone, LogOut, Menu, X, Bell, ChevronRight, User
} from "lucide-react";

const navItems = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/app/cost-estimation", label: "Cost Estimation", icon: DollarSign },
  { to: "/app/material-optimization", label: "Material Optimization", icon: Package },
  { to: "/app/schedule", label: "Schedule Optimization", icon: Calendar },
  { to: "/app/blueprint", label: "Blueprint Analysis", icon: FileSearch },
  { to: "/app/risk-prediction", label: "Risk Prediction", icon: AlertTriangle },
  { to: "/app/monitoring", label: "Project Monitoring", icon: Activity },
  { to: "/app/contact", label: "Help & Contact", icon: Phone },
];

export function Layout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications] = useState(3);

  const handleLogout = () => {
    navigate("/");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-700">
        <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <HardHat size={20} className="text-white" />
        </div>
        <div>
          <div className="text-white" style={{ fontSize: "1rem", fontWeight: 700 }}>BuildWise</div>
          <div className="text-orange-400 text-xs">GenAI Platform</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <p className="text-slate-500 text-xs px-2 mb-2 uppercase tracking-wider">Main Menu</p>
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                isActive
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                  : "text-slate-400 hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className={isActive ? "text-white" : "text-slate-400"} />
                <span style={{ fontWeight: isActive ? 600 : 400 }}>{label}</span>
                {isActive && <ChevronRight size={14} className="ml-auto" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3 px-2 mb-3">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm truncate" style={{ fontWeight: 600 }}>Rajesh Kumar</p>
            <p className="text-slate-400 text-xs truncate">Project Engineer</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all text-sm"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-60 bg-slate-800 flex-col flex-shrink-0 shadow-xl">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-60 bg-slate-800 flex flex-col shadow-2xl">
            <SidebarContent />
          </div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3 flex items-center gap-4 shadow-sm">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
          >
            <Menu size={20} />
          </button>

          <div className="flex-1">
            <h1 className="text-slate-800 hidden sm:block" style={{ fontSize: "1.1rem", fontWeight: 600 }}>
              BuildWise — AI Construction Planning
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-600">
              <Bell size={20} />
              {notifications > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-orange-500 rounded-full text-white flex items-center justify-center" style={{ fontSize: "10px", fontWeight: 700 }}>
                  {notifications}
                </span>
              )}
            </button>

            {/* Mobile User */}
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center lg:hidden">
              <User size={16} className="text-white" />
            </div>

            {/* Desktop User */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2 border border-slate-200">
              <div className="w-7 h-7 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                <User size={14} className="text-white" />
              </div>
              <div>
                <p className="text-slate-800 text-sm" style={{ fontWeight: 600 }}>Rajesh Kumar</p>
                <p className="text-slate-400 text-xs">Engineer</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
