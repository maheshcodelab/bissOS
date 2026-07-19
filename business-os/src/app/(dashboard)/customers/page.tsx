"use client";

import { useState } from "react";
import {
  Users,
  Search,
  Plus,
  MessageSquare,
  ChevronRight,
  TrendingUp,
  CreditCard,
  Award,
  AlertCircle,
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const mockCustomers = [
  { id: "1", name: "Amit Sharma", phone: "9876543210", email: "amit.sharma@gmail.com", outstanding: 1200, limit: 10000, points: 350, type: "Regular", joined: "2026-01-10", lastPurchase: "2026-06-25", anniversary: "Dec 12" },
  { id: "2", name: "Priya Patel", phone: "8765432109", email: "priya.patel@yahoo.com", outstanding: 0, limit: 5000, points: 120, type: "Regular", joined: "2026-03-15", lastPurchase: "2026-06-20", anniversary: "Aug 24" },
  { id: "3", name: "Rajesh Kumar", phone: "7654321098", email: "rajesh.k@rediffmail.com", outstanding: 4500, limit: 15000, points: 680, type: "VIP", joined: "2025-11-05", lastPurchase: "2026-06-27", anniversary: "May 18" },
  { id: "4", name: "Sunita Devi", phone: "9988776655", email: "", outstanding: 320, limit: 2000, points: 45, type: "Walk-in", joined: "2026-05-20", lastPurchase: "2026-06-18", anniversary: "" },
  { id: "5", name: "Vikram Singh", phone: "8877665544", email: "vikram.singh@outlook.com", outstanding: 0, limit: 8000, points: 190, type: "Regular", joined: "2026-02-28", lastPurchase: "2026-05-14", anniversary: "Oct 05" },
  { id: "6", name: "Ananya Iyer", phone: "7766554433", email: "ananya.iyer@gmail.com", outstanding: 890, limit: 12000, points: 410, type: "VIP", joined: "2026-04-12", lastPurchase: "2026-06-26", anniversary: "Jan 15" },
  { id: "7", name: "Suresh Gupta", phone: "9090909090", email: "", outstanding: 6100, limit: 10000, points: 150, type: "Regular", joined: "2026-01-22", lastPurchase: "2026-06-22", anniversary: "Feb 20" },
  { id: "8", name: "Karan Malhotra", phone: "9191919191", email: "karan.m@gmail.com", outstanding: 0, limit: 5000, points: 80, type: "Regular", joined: "2026-06-01", lastPurchase: "2026-06-15", anniversary: "" },
];

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "outstanding" | "vip">("all");
  const [selectedCustomer, setSelectedCustomer] = useState<typeof mockCustomers[0] | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Stats calculation
  const stats = {
    total: mockCustomers.length,
    outstandingCount: mockCustomers.filter((c) => c.outstanding > 0).length,
    totalOutstanding: mockCustomers.reduce((acc, c) => acc + c.outstanding, 0),
    vipCount: mockCustomers.filter((c) => c.type === "VIP").length,
  };

  const filteredCustomers = mockCustomers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    
    if (filter === "outstanding") return matchesSearch && c.outstanding > 0;
    if (filter === "vip") return matchesSearch && c.type === "VIP";
    return matchesSearch;
  });

  const sendWhatsAppReminder = (c: typeof mockCustomers[0]) => {
    const msg = encodeURIComponent(
      `Hello ${c.name}, this is a gentle reminder that your outstanding balance of ₹${c.outstanding} is pending. Please settle it soon. Thank you!`
    );
    window.open(`https://wa.me/91${c.phone}?text=${msg}`, "_blank");
    toast.success("WhatsApp reminder link generated!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Customers</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Manage customer credit and loyalty programs</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 gradient-brand text-white text-sm font-medium rounded-xl hover:opacity-90 transition shadow-md"
        >
          <Plus className="w-4 h-4" /> Add Customer
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Customers", value: stats.total, icon: Users, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-950/20" },
          { label: "Customers with Dues", value: stats.outstandingCount, icon: AlertCircle, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950/20" },
          { label: "Total Outstanding Dues", value: formatCurrency(stats.totalOutstanding), icon: CreditCard, color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-950/20" },
          { label: "VIP Members", value: stats.vipCount, icon: Award, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/20" },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{stat.label}</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</h3>
            </div>
            <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or phone..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none"
          />
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
          {[
            { id: "all", label: "All Customers" },
            { id: "outstanding", label: "Outstanding Dues" },
            { id: "vip", label: "VIP Members" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                filter === tab.id
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid / Customer Table */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 bg-slate-50 dark:bg-slate-800/40 text-xs font-bold uppercase">
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Loyalty Points</th>
                  <th className="px-6 py-4">Credit / Limit</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredCustomers.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedCustomer(c)}
                    className={`cursor-pointer hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition ${
                      selectedCustomer?.id === c.id ? "bg-indigo-50/30 dark:bg-indigo-950/10" : ""
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900 dark:text-white">{c.name}</div>
                      <div className="text-xs text-slate-400 dark:text-slate-500">{c.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium">
                        <Award className="w-4 h-4 text-amber-500" /> {c.points} pts
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div
                        className={`font-semibold ${
                          c.outstanding > 0 ? "text-red-500" : "text-slate-900 dark:text-white"
                        }`}
                      >
                        {formatCurrency(c.outstanding)}
                      </div>
                      <div className="text-[10px] text-slate-400">Limit: {formatCurrency(c.limit)}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          c.type === "VIP"
                            ? "bg-purple-50 dark:bg-purple-950/30 text-purple-600"
                            : c.type === "Regular"
                            ? "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600"
                            : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {c.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        {c.outstanding > 0 && (
                          <button
                            onClick={() => sendWhatsAppReminder(c)}
                            title="Send WhatsApp Balance Due Reminder"
                            className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedCustomer(c)}
                          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Details Pane */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-sm">
          {selectedCustomer ? (
            <div className="space-y-6 animate-fade-up">
              {/* Header */}
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  {selectedCustomer.name.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedCustomer.name}</h3>
                <span className="inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600">
                  {selectedCustomer.type} Member
                </span>
              </div>

              {/* Bio details */}
              <div className="space-y-3.5 border-t border-slate-100 dark:border-slate-800 pt-5">
                <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>{selectedCustomer.phone}</span>
                </div>
                {selectedCustomer.email && (
                  <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>{selectedCustomer.email}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>Joined on {selectedCustomer.joined}</span>
                </div>
                {selectedCustomer.anniversary && (
                  <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                    <Award className="w-4 h-4 text-slate-400" />
                    <span>Anniversary: {selectedCustomer.anniversary}</span>
                  </div>
                )}
              </div>

              {/* Ledger Summary */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Credit Ledger</h4>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Credit Limit</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {formatCurrency(selectedCustomer.limit)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Outstanding Balance</span>
                  <span className={`font-black ${selectedCustomer.outstanding > 0 ? "text-red-500" : "text-emerald-500"}`}>
                    {formatCurrency(selectedCustomer.outstanding)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Available Credit</span>
                  <span className="font-bold text-emerald-500">
                    {formatCurrency(selectedCustomer.limit - selectedCustomer.outstanding)}
                  </span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex gap-2">
                <button
                  onClick={() => sendWhatsAppReminder(selectedCustomer)}
                  className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-md flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" /> Send Reminder
                </button>
                <button
                  onClick={() => {
                    toast.success("Payment Recorded Successfully!");
                    // update mock outstanding
                    selectedCustomer.outstanding = 0;
                    setSelectedCustomer({ ...selectedCustomer });
                  }}
                  disabled={selectedCustomer.outstanding === 0}
                  className="flex-1 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition shadow-md flex items-center justify-center gap-2"
                >
                  Record Payment
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-slate-400">
              <Users className="w-12 h-12 stroke-[1.5] mb-2" />
              <p className="text-sm">Select a customer to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
