import { useState } from "react";
import { useNavigate } from "react-router";
import { Building2, Eye, EyeOff, HardHat, Lock, Mail, User, Phone } from "lucide-react";

const CONSTRUCTION_BG = "https://images.unsplash.com/photo-1711267250254-727d855b00cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBidWlsZGluZyUyMHNpdGUlMjBhZXJpYWwlMjB2aWV3fGVufDF8fHx8MTc3Mjc3Njc3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

export function LoginPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "Engineer",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!isLogin && !form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email";
    if (!form.password.trim()) errs.password = "Password is required";
    else if (form.password.length < 6) errs.password = "Min 6 characters";
    if (!isLogin && !form.phone.trim()) errs.phone = "Phone is required";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/app");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src={CONSTRUCTION_BG}
          alt="Construction site"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/80 to-slate-900/90" />
        <div className="relative z-10 flex flex-col justify-center items-start p-12 text-white">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
              <HardHat size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-white" style={{ fontSize: "1.75rem", fontWeight: 700 }}>BuildWise</h1>
              <p className="text-orange-300 text-sm">GenAI Construction Platform</p>
            </div>
          </div>
          <h2 className="text-white mb-4" style={{ fontSize: "2.25rem", fontWeight: 700, lineHeight: 1.2 }}>
            Smart Construction<br />Planning Powered by AI
          </h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            Transform your construction projects with intelligent cost estimation, schedule optimization, 
            and real-time risk prediction.
          </p>
          <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
            {[
              { icon: "💰", label: "Cost Estimation", sub: "in ₹ Rupees" },
              { icon: "📅", label: "AI Scheduling", sub: "Optimized timelines" },
              { icon: "⚠️", label: "Risk Prediction", sub: "Before it happens" },
              { icon: "📐", label: "Blueprint AI", sub: "Design analysis" },
            ].map((feat) => (
              <div key={feat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <div className="text-2xl mb-1">{feat.icon}</div>
                <div className="text-white text-sm" style={{ fontWeight: 600 }}>{feat.label}</div>
                <div className="text-slate-400 text-xs">{feat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
              <HardHat size={22} className="text-white" />
            </div>
            <div>
              <span className="text-slate-800" style={{ fontSize: "1.5rem", fontWeight: 700 }}>BuildWise</span>
              <p className="text-orange-500 text-xs">GenAI Construction Platform</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Tab Toggle */}
            <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 rounded-lg text-sm transition-all ${
                  isLogin ? "bg-orange-500 text-white shadow-md" : "text-slate-600 hover:text-slate-800"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 rounded-lg text-sm transition-all ${
                  !isLogin ? "bg-orange-500 text-white shadow-md" : "text-slate-600 hover:text-slate-800"
                }`}
              >
                Register
              </button>
            </div>

            <h2 className="text-slate-800 mb-1" style={{ fontSize: "1.5rem", fontWeight: 700 }}>
              {isLogin ? "Welcome Back!" : "Create Account"}
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              {isLogin ? "Sign in to your BuildWise dashboard" : "Join BuildWise to start planning smarter"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-slate-700 text-sm mb-1">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Rajesh Kumar"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
              )}

              <div>
                <label className="block text-slate-700 text-sm mb-1">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="rajesh@buildwise.in"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-slate-700 text-sm mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
              )}

              {!isLogin && (
                <div>
                  <label className="block text-slate-700 text-sm mb-1">Role</label>
                  <div className="relative">
                    <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm appearance-none"
                    >
                      <option>Engineer</option>
                      <option>Project Manager</option>
                      <option>Architect</option>
                      <option>Contractor</option>
                      <option>Site Supervisor</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-slate-700 text-sm mb-1">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full pl-9 pr-10 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              {isLogin && (
                <div className="text-right">
                  <a href="#" className="text-orange-500 text-sm hover:underline">Forgot password?</a>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                style={{ fontWeight: 600 }}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {isLogin ? "Signing In..." : "Creating Account..."}
                  </>
                ) : (
                  isLogin ? "Sign In to Dashboard" : "Create Account"
                )}
              </button>
            </form>

            <div className="mt-4 text-center text-sm text-slate-500">
              {isLogin ? "New to BuildWise? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-orange-500 hover:underline"
                style={{ fontWeight: 600 }}
              >
                {isLogin ? "Register here" : "Sign in"}
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 text-center">
              <p className="text-slate-400 text-xs">Demo: Use any email & password (6+ chars)</p>
            </div>
          </div>

          <p className="text-center text-slate-400 text-xs mt-4">
            © 2026 BuildWise — GenAI Forge 2026 Project
          </p>
        </div>
      </div>
    </div>
  );
}
