'use client';

import { useState } from 'react';
import {
  BookOpen,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart2,
  ArrowUpCircle,
  ArrowDownCircle,
  IndianRupee,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// ─── Types ────────────────────────────────────────────────────────────────────

type TabId = 'cashbook' | 'bankbook' | 'daybook' | 'pl' | 'balance';

type TxType = 'Credit' | 'Debit';

interface Transaction {
  id: string;
  date: string;
  description: string;
  type: TxType;
  amount: number;
  balance: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const CASH_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: '01 Jun 2026',
    description: 'Opening Balance',
    type: 'Credit',
    amount: 15000,
    balance: 15000,
  },
  {
    id: '2',
    date: '03 Jun 2026',
    description: 'Sales – POS (INV-0098)',
    type: 'Credit',
    amount: 3450,
    balance: 18450,
  },
  {
    id: '3',
    date: '05 Jun 2026',
    description: 'Wholesale Purchase – Agro Traders',
    type: 'Debit',
    amount: 8200,
    balance: 10250,
  },
  {
    id: '4',
    date: '08 Jun 2026',
    description: 'Sales – POS (INV-0101 to 0104)',
    type: 'Credit',
    amount: 6780,
    balance: 17030,
  },
  {
    id: '5',
    date: '10 Jun 2026',
    description: 'Rent – Shop Premises',
    type: 'Debit',
    amount: 5000,
    balance: 12030,
  },
  {
    id: '6',
    date: '12 Jun 2026',
    description: 'Employee Salary – June Advance',
    type: 'Debit',
    amount: 3500,
    balance: 8530,
  },
  {
    id: '7',
    date: '15 Jun 2026',
    description: 'Sales – POS (INV-0105 to 0108)',
    type: 'Credit',
    amount: 9120,
    balance: 17650,
  },
  {
    id: '8',
    date: '18 Jun 2026',
    description: 'Electricity Bill – KSEB',
    type: 'Debit',
    amount: 1250,
    balance: 16400,
  },
  {
    id: '9',
    date: '22 Jun 2026',
    description: 'Sales – POS (INV-0109 to 0111)',
    type: 'Credit',
    amount: 5640,
    balance: 22040,
  },
  {
    id: '10',
    date: '28 Jun 2026',
    description: 'Sales – Today (INV-0112)',
    type: 'Credit',
    amount: 1877.5,
    balance: 23917.5,
  },
];

const PL_DATA = [
  { month: 'Jan', Revenue: 48200, Expenses: 31500 },
  { month: 'Feb', Revenue: 52300, Expenses: 33800 },
  { month: 'Mar', Revenue: 61000, Expenses: 38200 },
  { month: 'Apr', Revenue: 57800, Expenses: 36400 },
  { month: 'May', Revenue: 63500, Expenses: 40100 },
  { month: 'Jun', Revenue: 69200, Expenses: 42600 },
];

const TABS: { id: TabId; label: string }[] = [
  { id: 'cashbook', label: 'Cash Book' },
  { id: 'bankbook', label: 'Bank Book' },
  { id: 'daybook', label: 'Day Book' },
  { id: 'pl', label: 'Profit & Loss' },
  { id: 'balance', label: 'Balance Sheet' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatINR(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function CashBookTab() {
  const totalCredits = CASH_TRANSACTIONS.filter((t) => t.type === 'Credit').reduce(
    (s, t) => s + t.amount,
    0
  );
  const totalDebits = CASH_TRANSACTIONS.filter((t) => t.type === 'Debit').reduce(
    (s, t) => s + t.amount,
    0
  );
  const opening = 15000;
  const closing = opening + totalCredits - totalDebits;

  return (
    <div className="flex flex-col gap-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: 'Opening Balance',
            value: formatINR(opening),
            icon: BookOpen,
            color: 'text-gray-600 dark:text-gray-400',
            bg: 'bg-gray-100 dark:bg-gray-700',
          },
          {
            label: 'Total Credits',
            value: formatINR(totalCredits),
            icon: ArrowUpCircle,
            color: 'text-emerald-600 dark:text-emerald-400',
            bg: 'bg-emerald-50 dark:bg-emerald-900/20',
          },
          {
            label: 'Total Debits',
            value: formatINR(totalDebits),
            icon: ArrowDownCircle,
            color: 'text-red-600 dark:text-red-400',
            bg: 'bg-red-50 dark:bg-red-900/20',
          },
          {
            label: 'Closing Balance',
            value: formatINR(closing),
            icon: DollarSign,
            color: 'text-indigo-600 dark:text-indigo-400',
            bg: 'bg-indigo-50 dark:bg-indigo-900/20',
          },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div
            key={label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                {label}
              </p>
              <div className={`rounded-lg p-2 ${bg}`}>
                <Icon className={`h-4 w-4 ${color}`} />
              </div>
            </div>
            <p className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Transaction Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Cash Book – June 2026
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 dark:border-gray-700 dark:bg-gray-700/50">
                {['Date', 'Description', 'Type', 'Amount', 'Balance'].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {CASH_TRANSACTIONS.map((tx) => (
                <tr
                  key={tx.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                >
                  <td className="whitespace-nowrap px-5 py-3 text-xs text-gray-600 dark:text-gray-300">
                    {tx.date}
                  </td>
                  <td className="px-5 py-3 text-gray-900 dark:text-white">
                    {tx.description}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        tx.type === 'Credit'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400'
                          : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                      }`}
                    >
                      {tx.type === 'Credit' ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1">
                      <IndianRupee className="h-3 w-3 text-gray-400" />
                      <span
                        className={`font-semibold ${
                          tx.type === 'Credit'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1">
                      <IndianRupee className="h-3 w-3 text-gray-400" />
                      <span className="font-medium text-gray-900 dark:text-white">
                        {tx.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PLTab() {
  const totalRevenue = PL_DATA.reduce((s, d) => s + d.Revenue, 0);
  const totalExpenses = PL_DATA.reduce((s, d) => s + d.Expenses, 0);
  const netProfit = totalRevenue - totalExpenses;
  const margin = ((netProfit / totalRevenue) * 100).toFixed(1);

  return (
    <div className="flex flex-col gap-6">
      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-900/20">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
            Total Revenue
          </p>
          <p className="mt-2 text-2xl font-bold text-emerald-700 dark:text-emerald-300">
            {formatINR(totalRevenue)}
          </p>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 dark:border-red-800 dark:bg-red-900/20">
          <p className="text-xs font-semibold uppercase tracking-wide text-red-700 dark:text-red-400">
            Total Expenses
          </p>
          <p className="mt-2 text-2xl font-bold text-red-700 dark:text-red-300">
            {formatINR(totalExpenses)}
          </p>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-5 dark:border-indigo-800 dark:bg-indigo-900/20">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
            Net Profit ({margin}% margin)
          </p>
          <p className="mt-2 text-2xl font-bold text-indigo-700 dark:text-indigo-300">
            {formatINR(netProfit)}
          </p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 flex items-center gap-2">
          <BarChart2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Revenue vs Expenses – Jan to Jun 2026
          </h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={PL_DATA} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              formatter={(value: any) => [
                `₹${Number(value).toLocaleString('en-IN')}`,
              ]}
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                background: '#ffffff',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Expenses" fill="#f87171" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly Breakdown */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Monthly Breakdown
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 dark:border-gray-700 dark:bg-gray-700/50">
                {['Month', 'Revenue', 'Expenses', 'Net Profit', 'Margin'].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {PL_DATA.map((row) => {
                const profit = row.Revenue - row.Expenses;
                const m = ((profit / row.Revenue) * 100).toFixed(1);
                return (
                  <tr
                    key={row.month}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                  >
                    <td className="px-5 py-3 font-medium text-gray-900 dark:text-white">
                      {row.month} 2026
                    </td>
                    <td className="px-5 py-3 text-emerald-600 dark:text-emerald-400">
                      {formatINR(row.Revenue)}
                    </td>
                    <td className="px-5 py-3 text-red-600 dark:text-red-400">
                      {formatINR(row.Expenses)}
                    </td>
                    <td className="px-5 py-3 font-semibold text-indigo-600 dark:text-indigo-400">
                      {formatINR(profit)}
                    </td>
                    <td className="px-5 py-3">
                      <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
                        {m}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PlaceholderTab({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white py-20 text-center dark:border-gray-600 dark:bg-gray-800">
      <BookOpen className="mb-3 h-10 w-10 text-gray-300 dark:text-gray-600" />
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {title}
      </p>
      <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
        Feature coming soon
      </p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AccountingPage() {
  const [activeTab, setActiveTab] = useState<TabId>('cashbook');

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* ── Header ── */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Accounting
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Manage your books, track cash flow and view financial reports
        </p>
      </div>

      {/* ── Tab Selector ── */}
      <div className="flex gap-1 overflow-x-auto rounded-xl border border-gray-200 bg-gray-100 p-1 dark:border-gray-700 dark:bg-gray-800">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-gray-700 dark:text-indigo-400'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      {activeTab === 'cashbook' && <CashBookTab />}
      {activeTab === 'bankbook' && <PlaceholderTab title="Bank Book" />}
      {activeTab === 'daybook' && <PlaceholderTab title="Day Book" />}
      {activeTab === 'pl' && <PLTab />}
      {activeTab === 'balance' && <PlaceholderTab title="Balance Sheet" />}
    </div>
  );
}
