"use client";

import { useState } from "react";
import {
  Settings,
  Store,
  FileText,
  Users,
  Bell,
  Lock,
  Database,
  Save,
  Globe,
  Upload,
  UserPlus,
  Shield,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

const mockUsers = [
  { id: "u1", name: "Mahesh Owner", email: "owner@store.com", role: "OWNER", status: "ACTIVE" },
  { id: "u2", name: "Sunil Manager", email: "sunil.k@store.com", role: "MANAGER", status: "ACTIVE" },
  { id: "u3", name: "Ramesh Cashier", email: "ramesh.v@store.com", role: "CASHIER", status: "ACTIVE" },
  { id: "u4", name: "Amit Staff", email: "amit.y@store.com", role: "STAFF", status: "INACTIVE" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [businessName, setBusinessName] = useState("Verma Kirana Store");
  const [businessType, setBusinessType] = useState("KIRANA_STORE");
  const [phone, setPhone] = useState("9876543210");
  const [email, setEmail] = useState("admin@store.com");
  const [gstin, setGstin] = useState("07AAAAA1111A1Z1");
  const [address, setAddress] = useState("12, Market Lane, Connaught Place, New Delhi");
  const [language, setLanguage] = useState("en");

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Business profile saved successfully!");
  };

  const tabs = [
    { id: "profile", label: "Business Profile", icon: Store },
    { id: "gst", label: "GST & Taxes", icon: Shield },
    { id: "invoice", label: "Invoice Templates", icon: FileText },
    { id: "users", label: "Users & Roles", icon: Users },
    { id: "backup", label: "Backup & Restore", icon: Database },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Configure platform behaviors, credentials, and profile details</p>
      </div>

      {/* Main Container Layout */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Side: Tabs Nav */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${
                  activeTab === tab.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right Side: Tab Contents Pane */}
        <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          {activeTab === "profile" && (
            <form onSubmit={handleSaveProfile} className="space-y-5 animate-fade-up">
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                Business Settings
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Business Name *</label>
                  <input
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Store Type *</label>
                  <select
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="KIRANA_STORE">Kirana Store</option>
                    <option value="CLOTHING_STORE">Clothing Store</option>
                    <option value="ELECTRONICS_SHOP">Electronics Shop</option>
                    <option value="GENERAL_RETAIL">General Retail</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Store Phone *</label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Store Email *</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Address *</label>
                  <textarea
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">GSTIN</label>
                  <input
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Platform Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="en">English (default)</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="submit"
                  className="px-5 py-2.5 gradient-brand text-white font-bold rounded-xl hover:opacity-90 transition flex items-center gap-1.5 text-xs shadow-md"
                >
                  <Save className="w-4 h-4" /> Save Business Profile
                </button>
              </div>
            </form>
          )}

          {activeTab === "gst" && (
            <div className="space-y-4 animate-fade-up">
              <h3 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-100 dark:border-slate-800 pb-3">
                GST Configuration
              </h3>
              <p className="text-xs text-slate-500">Configure default tax rules for item billing & purchases.</p>
              <div className="space-y-4 pt-3 max-w-md">
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-850 rounded-xl">
                  <div>
                    <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">Composite Tax Scheme</span>
                    <span className="text-[10px] text-slate-400">Enable flat composite billing tax without input credits.</span>
                  </div>
                  <input type="checkbox" className="w-4 h-4 text-indigo-600 border-slate-300 rounded" />
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-850 rounded-xl">
                  <div>
                    <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">E-Way Billing Direct Integration</span>
                    <span className="text-[10px] text-slate-400">Generate e-way transport bills directly from sales history.</span>
                  </div>
                  <input type="checkbox" className="w-4 h-4 text-indigo-600 border-slate-300 rounded" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "invoice" && (
            <div className="space-y-4 animate-fade-up">
              <h3 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-100 dark:border-slate-800 pb-3">
                Invoice Layout Templates
              </h3>
              <p className="text-xs text-slate-500">Customize the design format of receipts sent to clients.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {[
                  { name: "Retail Standard GST", desc: "A4 sheet print standard format with CGST/SGST/IGST breakdown.", active: true },
                  { name: "Compact Thermal Receipt", desc: "For 3-inch roll thermal receipt printers (POS speed).", active: false },
                  { name: "Wholesale Delivery Challan", desc: "Invoice detailing warehouse inventory lots for trucks.", active: false },
                ].map((tpl, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition ${
                      tpl.active
                        ? "bg-indigo-600/10 border-indigo-400 text-indigo-600 dark:text-indigo-400"
                        : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <p className="font-bold text-xs">{tpl.name}</p>
                    <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">{tpl.desc}</p>
                    <span className="block text-[10px] font-black uppercase mt-4">
                      {tpl.active ? "Selected Template" : "Select Template"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div className="space-y-5 animate-fade-up">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="font-bold text-slate-900 dark:text-white text-base">Users & Permissions (RBAC)</h3>
                <button
                  onClick={() => toast.info("Create new staff user profile")}
                  className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Invite User
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 bg-slate-50 dark:bg-slate-800/40 font-bold uppercase">
                      <th className="px-4 py-3">User Name</th>
                      <th className="px-4 py-3">Email Address</th>
                      <th className="px-4 py-3">Role Level</th>
                      <th className="px-4 py-3">Activity Status</th>
                      <th className="px-4 py-3 text-right">Delete</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {mockUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition animate-fade-up">
                        <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{user.name}</td>
                        <td className="px-4 py-3 text-slate-500">{user.email}</td>
                        <td className="px-4 py-3">
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400">
                            {user.role}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              user.status === "ACTIVE"
                                ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"
                                : "bg-red-50 dark:bg-red-950/30 text-red-600"
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            disabled={user.role === "OWNER"}
                            onClick={() => toast.success(`User ${user.name} deleted`)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-30"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "backup" && (
            <div className="space-y-4 animate-fade-up">
              <h3 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-100 dark:border-slate-800 pb-3">
                Automatic Cloud Backups
              </h3>
              <p className="text-xs text-slate-500">BusinessOS secures encrypted snapshots of sales history and item directories.</p>
              <div className="space-y-4 pt-3 max-w-md">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-850 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">Last Backup</span>
                    <span className="text-[10px] text-slate-400">Today at 12:40 PM (Encrypted SQLite file)</span>
                  </div>
                  <button
                    onClick={() => toast.success("Backup downloaded successfully!")}
                    className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-bold transition flex items-center gap-1.5 shadow-sm"
                  >
                    <Database className="w-3.5 h-3.5" /> Download SQL Backup
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
