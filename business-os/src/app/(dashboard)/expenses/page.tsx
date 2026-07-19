"use client";

import { useState } from "react";
import {
  Wallet,
  Plus,
  Search,
  Calendar,
  Filter,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Building,
  Wrench,
  Zap,
  Car,
  Tag,
  ArrowRight,
  X,
  CreditCard,
  Coins,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const mockExpenses = [
  { id: "e1", category: "RENT", amount: 15000, description: "Monthly shop rent connaught place", date: "2026-06-01", paymentMethod: "BANK_TRANSFER" },
  { id: "e2", category: "SALARY", amount: 22000, description: "Staff salary for Ramesh and Sunil", date: "2026-06-05", paymentMethod: "BANK_TRANSFER" },
  { id: "e3", category: "ELECTRICITY", amount: 4800, description: "BSES Yamuna electricity bill", date: "2026-06-15", paymentMethod: "UPI" },
  { id: "e4", category: "FUEL", amount: 1200, description: "Delivery vehicle petrol refilling", date: "2026-06-18", paymentMethod: "CASH" },
  { id: "e5", category: "TRANSPORT", amount: 3500, description: "Goods loading & cartage transport charges", date: "2026-06-20", paymentMethod: "CASH" },
  { id: "e6", category: "REPAIRS", amount: 1800, description: "Repairing front counter lock and display lighting", date: "2026-06-22", paymentMethod: "UPI" },
  { id: "e7", category: "INTERNET", amount: 999, description: "Airtel Xstream Fiber broadband wifi recharge", date: "2026-06-10", paymentMethod: "UPI" },
  { id: "e8", category: "MISCELLANEOUS", amount: 500, description: "Tea and snacks for clients", date: "2026-06-26", paymentMethod: "CASH" },
  { id: "e9", category: "MARKETING", amount: 3000, description: "Printing pamphlets and discount flyers", date: "2026-06-12", paymentMethod: "CARD" },
  { id: "e10", category: "PACKAGING", amount: 2500, description: "Purchased biodegradable bags and boxes", date: "2026-06-08", paymentMethod: "UPI" },
];

const categoryIcons: Record<string, any> = {
  RENT: Building,
  SALARY: Wallet,
  ELECTRICITY: Zap,
  FUEL: Car,
  TRANSPORT: Car,
  REPAIRS: Wrench,
  INTERNET: Zap,
  MISCELLANEOUS: Tag,
  MARKETING: Tag,
  PACKAGING: Tag,
};

export default function ExpensesPage() {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ category: "MISCELLANEOUS", amount: "", description: "", paymentMethod: "CASH" });

  const totalThisMonth = mockExpenses.reduce((acc, e) => acc + e.amount, 0);

  const categoryBreakdown = mockExpenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const filteredExpenses = mockExpenses.filter((e) =>
    e.description.toLowerCase().includes(search.toLowerCase()) ||
    e.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.amount || Number(form.amount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    toast.success("Expense Recorded Successfully!");
    mockExpenses.unshift({
      id: `e-${Date.now()}`,
      category: form.category,
      amount: Number(form.amount),
      description: form.description,
      date: new Date().toISOString().split("T")[0],
      paymentMethod: form.paymentMethod,
    });
    setForm({ category: "MISCELLANEOUS", amount: "", description: "", paymentMethod: "CASH" });
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Expenses</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Track and categorize store operational costs</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2 gradient-brand text-white text-sm font-medium rounded-xl hover:opacity-90 transition shadow-md"
        >
          <Plus className="w-4 h-4" /> Add Expense
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Outflow (Month)</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">{formatCurrency(totalThisMonth)}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/20 text-red-500 flex items-center justify-center">
            <TrendingDown className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Fixed Rent & Salaries</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {formatCurrency((categoryBreakdown["RENT"] || 0) + (categoryBreakdown["SALARY"] || 0))}
            </h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 flex items-center justify-center">
            <Building className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Variable Utilities & Misc</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {formatCurrency(totalThisMonth - ((categoryBreakdown["RENT"] || 0) + (categoryBreakdown["SALARY"] || 0)))}
            </h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center">
            <Zap className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Grid: Category Breakdown + List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Breakdown Progress */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Category Breakdown</h3>
          <div className="space-y-4">
            {Object.entries(categoryBreakdown).map(([category, amount]) => {
              const percentage = ((amount / totalThisMonth) * 100).toFixed(0);
              return (
                <div key={category} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-300">{category}</span>
                    <span className="text-slate-500">
                      {formatCurrency(amount)} ({percentage}%)
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expenses List */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between">
          <div>
            <div className="p-4 border-b border-slate-100 dark:border-slate-800">
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search expenses..."
                  className="pl-9 pr-4 py-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 bg-slate-50 dark:bg-slate-800/40 font-bold uppercase">
                    <th className="px-6 py-3">Category</th>
                    <th className="px-6 py-3">Description</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Payment</th>
                    <th className="px-6 py-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredExpenses.map((exp) => {
                    const Icon = categoryIcons[exp.category] || Tag;
                    return (
                      <tr key={exp.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition">
                        <td className="px-6 py-3">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-semibold text-[10px]">
                            <Icon className="w-3 h-3" />
                            {exp.category}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-slate-700 dark:text-slate-300 font-medium truncate max-w-xs">
                          {exp.description}
                        </td>
                        <td className="px-6 py-3 text-slate-400">{exp.date}</td>
                        <td className="px-6 py-3 text-slate-500 font-medium text-[10px]">{exp.paymentMethod}</td>
                        <td className="px-6 py-3 text-right font-bold text-slate-900 dark:text-white">
                          {formatCurrency(exp.amount)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md shadow-2xl animate-fade-up">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Record Store Expense</h3>
              <button
                onClick={() => setShowAdd(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddExpense} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none"
                >
                  <option value="RENT">Rent</option>
                  <option value="SALARY">Salary</option>
                  <option value="ELECTRICITY">Electricity</option>
                  <option value="FUEL">Fuel</option>
                  <option value="TRANSPORT">Transport</option>
                  <option value="REPAIRS">Repairs</option>
                  <option value="INTERNET">Internet</option>
                  <option value="MARKETING">Marketing</option>
                  <option value="PACKAGING">Packaging</option>
                  <option value="MISCELLANEOUS">Miscellaneous</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Amount (₹) *
                </label>
                <input
                  type="number"
                  required
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  placeholder="0.00"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Payment Method *
                </label>
                <select
                  value={form.paymentMethod}
                  onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none"
                >
                  <option value="CASH">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="CARD">Card</option>
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Description / Note
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe details e.g., Airtel WiFi Recharge"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none"
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 gradient-brand text-white font-bold rounded-xl hover:opacity-90 transition shadow-lg text-xs"
                >
                  Save Expense
                </button>
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="flex-1 py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
