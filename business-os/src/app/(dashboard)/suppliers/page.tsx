"use client";

import { useState } from "react";
import {
  Building2,
  Search,
  Plus,
  Phone,
  Mail,
  MapPin,
  Star,
  ChevronRight,
  TrendingDown,
  DollarSign,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const mockSuppliers = [
  { id: "s1", name: "ITC Distributor Delhi", phone: "9876501234", email: "delhi.itc@itc.in", city: "Delhi", gstin: "07AAAAA1234A1Z1", balance: 5000, rating: 5, pendingDeliveries: 1 },
  { id: "s2", name: "Hindustan Unilever Ltd", phone: "8765402345", email: "hul.orders@hul.com", city: "Mumbai", gstin: "27BBBBB2345B1Z2", balance: 0, rating: 4, pendingDeliveries: 0 },
  { id: "s3", name: "Amul Dairy Cooperatives", phone: "7654303456", email: "sales@amul.coop", city: "Anand", gstin: "24CCCCC3456C1Z3", balance: 18500, rating: 5, pendingDeliveries: 0 },
  { id: "s4", name: "Nestle India Region A", phone: "9988704567", email: "nestle.b2b@nestle.in", city: "Gurugram", gstin: "06DDDDD4567D1Z4", balance: 0, rating: 4, pendingDeliveries: 1 },
  { id: "s5", name: "Britannia Industries", phone: "8877605678", email: "britannia.orders@britannia.co.in", city: "Kolkata", gstin: "19EEEEE5678E1Z5", balance: 0, rating: 4, pendingDeliveries: 0 },
  { id: "s6", name: "PepsiCo India Ltd", phone: "7766506789", email: "pepsico.b2b@pepsico.com", city: "Gurugram", gstin: "06FFFFF6789F1Z6", balance: 28000, rating: 5, pendingDeliveries: 0 },
];

export default function SuppliersPage() {
  const [search, setSearch] = useState("");

  const stats = {
    totalSuppliers: mockSuppliers.length,
    outstandingDue: mockSuppliers.reduce((acc, s) => acc + s.balance, 0),
    activeCount: mockSuppliers.filter((s) => s.balance > 0).length,
    highRated: mockSuppliers.filter((s) => s.rating === 5).length,
  };

  const filteredSuppliers = mockSuppliers.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.gstin.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Suppliers</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Manage partner suppliers, orders, and purchase rates</p>
        </div>
        <button
          onClick={() => toast.info("Add Supplier wizard")}
          className="flex items-center gap-2 px-4 py-2 gradient-brand text-white text-sm font-medium rounded-xl hover:opacity-90 transition shadow-md"
        >
          <Plus className="w-4 h-4" /> Add Supplier
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Suppliers", value: stats.totalSuppliers, icon: Building2, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-950/20" },
          { label: "Suppliers with Dues", value: stats.activeCount, icon: AlertCircle, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950/20" },
          { label: "Total Balance Due", value: formatCurrency(stats.outstandingDue), icon: DollarSign, color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-950/20" },
          { label: "Premium Partners (5★)", value: stats.highRated, icon: Star, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/20" },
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

      {/* Search Header */}
      <div className="relative max-w-xs">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by supplier name or GSTIN..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none"
        />
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredSuppliers.map((s) => (
          <div
            key={s.id}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-md transition duration-200"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-lg">
                  {s.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < s.rating ? "text-amber-400 fill-amber-400" : "text-slate-200 dark:text-slate-800"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">{s.name}</h3>
              <p className="text-xs text-slate-400 mb-4">GSTIN: {s.gstin}</p>

              <div className="space-y-2.5 mb-6">
                <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>{s.phone}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>{s.email}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span>{s.city}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Balance Due</span>
                <span className={`text-base font-extrabold ${s.balance > 0 ? "text-red-500" : "text-slate-700 dark:text-slate-300"}`}>
                  {formatCurrency(s.balance)}
                </span>
              </div>
              <button
                onClick={() => {
                  if (s.balance > 0) {
                    toast.success(`Payment of ${formatCurrency(s.balance)} processed!`);
                    s.balance = 0;
                  } else {
                    toast.info("No balance due to pay");
                  }
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition shadow-sm ${
                  s.balance > 0
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200"
                }`}
              >
                {s.balance > 0 ? "Record Payment" : "No Due"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
