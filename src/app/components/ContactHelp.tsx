import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle, HardHat, Headphones, Building2, AlertTriangle, User } from "lucide-react";

const contacts = [
  {
    category: "24/7 Emergency Helpline",
    icon: AlertTriangle,
    color: "bg-red-500",
    lightColor: "bg-red-50 border-red-200",
    textColor: "text-red-600",
    entries: [
      { name: "Emergency Construction Support", number: "+91 1800-XXX-0001", available: "24/7", type: "Toll-Free" },
      { name: "Site Safety Emergency", number: "+91 98765-00001", available: "24/7", type: "Direct" },
    ],
  },
  {
    category: "Technical Support",
    icon: Headphones,
    color: "bg-blue-500",
    lightColor: "bg-blue-50 border-blue-200",
    textColor: "text-blue-600",
    entries: [
      { name: "AI Platform Support", number: "+91 98765-11111", available: "Mon–Sat, 9am–6pm", type: "Direct" },
      { name: "BuildWise Tech Helpdesk", number: "+91 1800-XXX-0002", available: "Mon–Fri, 9am–8pm", type: "Toll-Free" },
      { name: "Blueprint Analysis Help", number: "+91 98765-22222", available: "Mon–Sat, 10am–5pm", type: "Direct" },
    ],
  },
  {
    category: "Project Consultants",
    icon: Building2,
    color: "bg-orange-500",
    lightColor: "bg-orange-50 border-orange-200",
    textColor: "text-orange-600",
    entries: [
      { name: "Structural Engineering Consultant", number: "+91 98765-33333", available: "Mon–Sat, 9am–6pm", type: "Direct" },
      { name: "Cost Estimation Expert", number: "+91 87654-44444", available: "Mon–Fri, 10am–5pm", type: "Direct" },
      { name: "Project Planning Advisor", number: "+91 76543-55555", available: "Mon–Sat, 9am–6pm", type: "Direct" },
    ],
  },
  {
    category: "Legal & Regulatory",
    icon: HardHat,
    color: "bg-purple-500",
    lightColor: "bg-purple-50 border-purple-200",
    textColor: "text-purple-600",
    entries: [
      { name: "Municipal Approval Guidance", number: "+91 65432-66666", available: "Mon–Fri, 10am–4pm", type: "Direct" },
      { name: "RERA & Legal Compliance", number: "+91 54321-77777", available: "Mon–Fri, 10am–5pm", type: "Direct" },
    ],
  },
  {
    category: "GenAI Forge Support",
    icon: User,
    color: "bg-teal-500",
    lightColor: "bg-teal-50 border-teal-200",
    textColor: "text-teal-600",
    entries: [
      { name: "SmartBridge Support", number: "+91 1800-XXX-0003", available: "Mon–Fri, 9am–6pm", type: "Toll-Free" },
      { name: "Hackathon Coordinator", number: "+91 43210-88888", available: "Mon–Sat, 10am–6pm", type: "Direct" },
    ],
  },
];

const emailContacts = [
  { label: "Technical Support", email: "support@buildwise.in", icon: Headphones },
  { label: "Business Inquiries", email: "business@buildwise.in", icon: Building2 },
  { label: "Media & Press", email: "media@buildwise.in", icon: Mail },
  { label: "GenAI Forge Team", email: "genaiforge@smartbridge.in", icon: Mail },
];

const offices = [
  { city: "Bengaluru (HQ)", address: "4th Floor, Tech Park, Whitefield, Bengaluru – 560066", phone: "+91 80-XXXX-0001" },
  { city: "Mumbai", address: "Level 12, BKC Plaza, Bandra Kurla Complex, Mumbai – 400051", phone: "+91 22-XXXX-0002" },
  { city: "Delhi NCR", address: "Tower B, Cyber Hub, DLF Phase 2, Gurugram – 122002", phone: "+91 11-XXXX-0003" },
  { city: "Chennai", address: "3rd Floor, Tidel Park, OMR, Chennai – 600113", phone: "+91 44-XXXX-0004" },
];

const faqs = [
  { q: "How accurate is the AI cost estimation?", a: "Our AI provides ±5–8% accuracy based on current market rates in your city. Always include a 10% contingency buffer." },
  { q: "Can I upload CAD drawings for blueprint analysis?", a: "Currently supported formats: PNG, JPG, PDF. DWG/DXF support is coming in the next release." },
  { q: "Is the data I upload secure?", a: "Yes. All uploads are encrypted and processed locally. We do not store your project data on our servers." },
  { q: "How do I export reports?", a: "Click 'Download Report' on any module. PDF exports are available; Excel export is coming soon." },
  { q: "What is the cost of BuildWise?", a: "BuildWise offers a Free tier (3 projects), Professional (₹2,999/month), and Enterprise plans. Contact us for Enterprise pricing." },
];

export function ContactHelp() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "", category: "Technical Support" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [copyToast, setCopyToast] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopyToast(text);
    setTimeout(() => setCopyToast(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {copyToast && (
        <div className="fixed top-4 right-4 z-50 bg-slate-800 text-white px-4 py-2 rounded-xl text-sm shadow-xl flex items-center gap-2">
          <CheckCircle size={14} className="text-green-400" /> Copied: {copyToast}
        </div>
      )}

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center">
          <Phone size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-slate-800" style={{ fontSize: "1.3rem", fontWeight: 700 }}>Help & Contact Us</h1>
          <p className="text-slate-500 text-sm">Get support, reach our experts, or find answers to your questions</p>
        </div>
      </div>

      {/* Emergency Banner */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
        <AlertTriangle size={20} className="text-red-500 flex-shrink-0" />
        <div>
          <p className="text-red-700 text-sm" style={{ fontWeight: 600 }}>Construction Site Emergency?</p>
          <p className="text-red-600 text-sm">Call our 24/7 emergency line immediately: <button onClick={() => handleCopy("+91 1800-XXX-0001")} className="underline" style={{ fontWeight: 700 }}>+91 1800-XXX-0001</button> (Toll-Free)</p>
        </div>
      </div>

      {/* Phone Contacts */}
      <div>
        <h2 className="text-slate-800 mb-4" style={{ fontSize: "1.1rem", fontWeight: 700 }}>Contact Numbers</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {contacts.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.category} className={`bg-white rounded-xl shadow-sm border p-5 ${section.lightColor}`}>
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-8 h-8 ${section.color} rounded-lg flex items-center justify-center`}>
                    <Icon size={16} className="text-white" />
                  </div>
                  <h3 className={`text-sm ${section.textColor}`} style={{ fontWeight: 700 }}>{section.category}</h3>
                </div>
                <div className="space-y-3">
                  {section.entries.map((entry, i) => (
                    <div key={i} className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-slate-700 text-xs" style={{ fontWeight: 600 }}>{entry.name}</p>
                        <p className="text-slate-400 text-xs flex items-center gap-1 mt-0.5">
                          <Clock size={10} /> {entry.available}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <button
                          onClick={() => handleCopy(entry.number)}
                          className="text-slate-800 text-xs hover:underline block"
                          style={{ fontWeight: 700 }}
                        >
                          {entry.number}
                        </button>
                        <span className={`text-xs ${entry.type === "Toll-Free" ? "text-green-600" : "text-slate-400"}`}>
                          {entry.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Emails */}
      <div>
        <h2 className="text-slate-800 mb-4" style={{ fontSize: "1.1rem", fontWeight: 700 }}>Email Contacts</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {emailContacts.map(e => {
            const Icon = e.icon;
            return (
              <button
                key={e.email}
                onClick={() => handleCopy(e.email)}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-all text-left"
              >
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                  <Icon size={14} className="text-blue-600" />
                </div>
                <p className="text-slate-700 text-xs mb-0.5" style={{ fontWeight: 600 }}>{e.label}</p>
                <p className="text-blue-600 text-xs" style={{ fontWeight: 500 }}>{e.email}</p>
                <p className="text-slate-400 text-xs mt-1">Click to copy</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Contact Form */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle size={18} className="text-teal-500" />
            <h2 className="text-slate-800" style={{ fontSize: "1rem", fontWeight: 600 }}>Send us a Message</h2>
          </div>

          {submitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle size={28} className="text-green-600" />
              </div>
              <p className="text-slate-800" style={{ fontWeight: 600 }}>Message Sent!</p>
              <p className="text-slate-500 text-sm mt-1">We'll get back to you within 24 hours.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "", category: "Technical Support" }); }}
                className="mt-4 text-teal-500 text-sm hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 text-xs mb-1">Your Name *</label>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    type="text" placeholder="Rajesh Kumar"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500" />
                </div>
                <div>
                  <label className="block text-slate-600 text-xs mb-1">Phone</label>
                  <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    type="tel" placeholder="+91 9876543210"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500" />
                </div>
              </div>
              <div>
                <label className="block text-slate-600 text-xs mb-1">Email *</label>
                <input required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  type="email" placeholder="you@email.com"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
              <div>
                <label className="block text-slate-600 text-xs mb-1">Category</label>
                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  {["Technical Support", "Cost Estimation Query", "Blueprint Analysis", "Schedule Planning", "Risk Assessment", "General Inquiry"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-slate-600 text-xs mb-1">Subject *</label>
                <input required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                  type="text" placeholder="Brief description of your query"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
              <div>
                <label className="block text-slate-600 text-xs mb-1">Message *</label>
                <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={4} placeholder="Describe your issue or question in detail..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-teal-500 hover:bg-teal-600 text-white py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-70"
                style={{ fontWeight: 600 }}>
                {loading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</> : <><Send size={14} /> Send Message</>}
              </button>
            </form>
          )}
        </div>

        <div className="space-y-4">
          {/* Office Locations */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={18} className="text-orange-500" />
              <h2 className="text-slate-800" style={{ fontSize: "1rem", fontWeight: 600 }}>Office Locations</h2>
            </div>
            <div className="space-y-4">
              {offices.map((o, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0 mt-1.5" />
                  <div>
                    <p className="text-slate-800 text-sm" style={{ fontWeight: 600 }}>{o.city}</p>
                    <p className="text-slate-500 text-xs">{o.address}</p>
                    <button onClick={() => handleCopy(o.phone)} className="text-orange-600 text-xs hover:underline mt-0.5">{o.phone}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
            <h2 className="text-slate-800 mb-4" style={{ fontSize: "1rem", fontWeight: 600 }}>Frequently Asked Questions</h2>
            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-slate-100 rounded-xl overflow-hidden">
                  <button
                    className="w-full text-left px-4 py-3 text-sm text-slate-700 flex items-center justify-between hover:bg-slate-50 transition-colors"
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    style={{ fontWeight: 500 }}
                  >
                    {faq.q}
                    <span className="text-slate-400 text-lg flex-shrink-0 ml-2">{expandedFaq === i ? "−" : "+"}</span>
                  </button>
                  {expandedFaq === i && (
                    <div className="px-4 pb-3 text-slate-600 text-sm bg-slate-50">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="bg-slate-800 rounded-xl p-5 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <HardHat size={20} className="text-orange-400" />
          <span className="text-white" style={{ fontSize: "1rem", fontWeight: 700 }}>BuildWise — GenAI Forge 2026</span>
        </div>
        <p className="text-slate-400 text-sm">
          A SmartBridge × NASSCOM FutureSkills Prime Hackathon Project | 
          Generative AI–Powered Construction Planning Platform
        </p>
        <p className="text-slate-500 text-xs mt-2">© 2026 BuildWise. All rights reserved. | Powered by GenAI</p>
      </div>
    </div>
  );
}
