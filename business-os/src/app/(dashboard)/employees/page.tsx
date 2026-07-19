"use client";

import { useState } from "react";
import {
  Users,
  Plus,
  Search,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Briefcase,
  ToggleLeft,
  ToggleRight,
  Edit2,
  Trash2,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const mockEmployees = [
  { id: "e1", name: "Sunil Kumar", role: "MANAGER", phone: "9876543210", email: "sunil.k@store.com", joined: "2026-01-15", salary: 25000, isActive: true },
  { id: "e2", name: "Ramesh Verma", role: "CASHIER", phone: "8765432109", email: "ramesh.v@store.com", joined: "2026-02-10", salary: 18000, isActive: true },
  { id: "e3", name: "Amit Yadav", role: "STAFF", phone: "7654321098", email: "amit.y@store.com", joined: "2026-04-01", salary: 12000, isActive: true },
  { id: "e4", name: "Pooja Sharma", role: "STAFF", phone: "9988776655", email: "pooja.s@store.com", joined: "2026-05-15", salary: 12000, isActive: false },
  { id: "e5", name: "Karan Singh", role: "CASHIER", phone: "8877665544", email: "karan.s@store.com", joined: "2026-06-01", salary: 18000, isActive: true },
];

export default function EmployeesPage() {
  const [search, setSearch] = useState("");

  const stats = {
    total: mockEmployees.length,
    active: mockEmployees.filter((e) => e.isActive).length,
    inactive: mockEmployees.filter((e) => !e.isActive).length,
    monthlyPayout: mockEmployees.filter((e) => e.isActive).reduce((acc, e) => acc + e.salary, 0),
  };

  const filtered = mockEmployees.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.role.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id: string) => {
    toast.success("Employee status updated successfully!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Employees & Staff</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Manage store employee accounts, roles, and salaries</p>
        </div>
        <button
          onClick={() => toast.info("Add Employee wizard")}
          className="flex items-center gap-2 px-4 py-2 gradient-brand text-white text-sm font-medium rounded-xl hover:opacity-90 transition shadow-md"
        >
          <Plus className="w-4 h-4" /> Add Staff Member
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Employees", value: stats.total, icon: Users, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-950/20" },
          { label: "Active Staff", value: stats.active, icon: CheckCircle, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/20" },
          { label: "On Leave / Inactive", value: stats.inactive, icon: AlertCircle, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950/20" },
          { label: "Monthly Salary Payout", value: formatCurrency(stats.monthlyPayout), icon: DollarSign, color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-950/20" },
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
          placeholder="Search staff members..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none"
        />
      </div>

      {/* Employee Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((emp) => (
          <div
            key={emp.id}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-md transition duration-200"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-lg">
                  {emp.name.split(" ").map((n) => n[0]).join("").toUpperCase()}
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    emp.role === "MANAGER"
                      ? "bg-purple-50 dark:bg-purple-950/30 text-purple-600"
                      : emp.role === "CASHIER"
                      ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {emp.role}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">{emp.name}</h3>

              <div className="space-y-2.5 mb-6">
                <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>{emp.phone}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>{emp.email}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>Joined: {emp.joined}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Salary</span>
                <span className="text-base font-extrabold text-slate-700 dark:text-slate-300">
                  {formatCurrency(emp.salary)} / mo
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleStatus(emp.id)}
                  className={`p-1.5 rounded-lg border transition ${
                    emp.isActive
                      ? "text-emerald-500 border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-50"
                      : "text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {emp.isActive ? <ToggleRight className="w-6 h-6" /> : <ToggleLeft className="w-6 h-6" />}
                </button>
                <button
                  onClick={() => toast.info(`Edit employee ${emp.name}`)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
