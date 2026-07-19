"use client";

import { useState } from "react";
import {
  Truck,
  Plus,
  Search,
  ChevronDown,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  Printer,
  ChevronRight,
  TrendingDown,
  Building2,
  DollarSign,
  Building,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const mockPurchases = [
  { id: "p1", poNumber: "PO-260601", supplier: "ITC Distributor Delhi", date: "2026-06-25", items: 12, total: 45000, paid: 40000, status: "RECEIVED", payment: "PARTIAL" },
  { id: "p2", poNumber: "PO-260602", supplier: "Hindustan Unilever Ltd", date: "2026-06-24", items: 8, total: 32000, paid: 32000, status: "RECEIVED", payment: "PAID" },
  { id: "p3", poNumber: "PO-260603", supplier: "Amul Dairy Cooperatives", date: "2026-06-26", items: 5, total: 18500, paid: 0, status: "RECEIVED", payment: "PENDING" },
  { id: "p4", poNumber: "PO-260604", supplier: "Nestle India Region A", date: "2026-06-27", items: 15, total: 60000, paid: 60000, status: "ORDERED", payment: "PAID" },
  { id: "p5", poNumber: "PO-260605", supplier: "Britannia Industries", date: "2026-06-22", items: 10, total: 15000, paid: 15000, status: "RECEIVED", payment: "PAID" },
  { id: "p6", poNumber: "PO-260606", supplier: "PepsiCo India Ltd", date: "2026-06-20", items: 22, total: 78000, paid: 50000, status: "RECEIVED", payment: "PARTIAL" },
];

export default function PurchasesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Calculations
  const stats = {
    totalPurchases: mockPurchases.reduce((acc, p) => acc + p.total, 0),
    totalPaid: mockPurchases.reduce((acc, p) => acc + p.paid, 0),
    totalDue: mockPurchases.reduce((acc, p) => acc + (p.total - p.paid), 0),
    pendingCount: mockPurchases.filter((p) => p.status === "ORDERED").length,
  };

  const filteredPurchases = mockPurchases.filter((p) => {
    const matchesSearch =
      p.poNumber.toLowerCase().includes(search.toLowerCase()) ||
      p.supplier.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Purchase Orders</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Track supplier invoices and stock inventory arrivals</p>
        </div>
        <button
          onClick={() => toast.info("New Purchase Flow triggered")}
          className="flex items-center gap-2 px-4 py-2 gradient-brand text-white text-sm font-medium rounded-xl hover:opacity-90 transition shadow-md"
        >
          <Plus className="w-4 h-4" /> New Purchase PO
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Purchases (Month)", value: formatCurrency(stats.totalPurchases), icon: DollarSign, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-950/20" },
          { label: "Total Paid", value: formatCurrency(stats.totalPaid), icon: CheckCircle, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/20" },
          { label: "Total Outstanding Due", value: formatCurrency(stats.totalDue), icon: AlertCircle, color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-950/20" },
          { label: "Pending Deliveries", value: stats.pendingCount, icon: Clock, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950/20" },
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
            placeholder="Search by PO# or Supplier..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none"
          />
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
          {[
            { id: "ALL", label: "All POs" },
            { id: "RECEIVED", label: "Received Stock" },
            { id: "ORDERED", label: "Pending" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                statusFilter === tab.id
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 bg-slate-50 dark:bg-slate-800/40 text-xs font-bold uppercase">
                <th className="px-6 py-4">PO / Reference</th>
                <th className="px-6 py-4">Supplier</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Items count</th>
                <th className="px-6 py-4">Financials</th>
                <th className="px-6 py-4">Delivery Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredPurchases.map((p) => {
                const balance = p.total - p.paid;
                return (
                  <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900 dark:text-white">{p.poNumber}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900 dark:text-white">{p.supplier}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{p.date}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-semibold">{p.items} products</td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900 dark:text-white">{formatCurrency(p.total)}</div>
                      <div className="text-[10px] text-slate-400">
                        Paid: {formatCurrency(p.paid)} | Due: {formatCurrency(balance)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          p.status === "RECEIVED"
                            ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"
                            : "bg-amber-50 dark:bg-amber-950/30 text-amber-600"
                        }`}
                      >
                        {p.status}
                      </span>
                      <span
                        className={`inline-block ml-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          p.payment === "PAID"
                            ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"
                            : p.payment === "PARTIAL"
                            ? "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600"
                            : "bg-red-50 dark:bg-red-950/30 text-red-600"
                        }`}
                      >
                        {p.payment}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => toast.success("Invoice PDF generated")}
                          title="Generate Invoice Receipt"
                          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => toast.info(`Viewing details of ${p.poNumber}`)}
                          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredPurchases.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-400">
                    No purchase orders found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
