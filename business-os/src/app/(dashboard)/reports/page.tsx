'use client';

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  DollarSign,
  Users,
  BarChart2,
  Download,
  FileText,
  Table,
  FileSpreadsheet,
  Calendar,
  Package,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// Mock Data
// ─────────────────────────────────────────────────────────────────────────────

const salesTrendData = [
  { day: 'Mon', sales: 42000, profit: 12600, orders: 38 },
  { day: 'Tue', sales: 58000, profit: 17400, orders: 52 },
  { day: 'Wed', sales: 51000, profit: 15300, orders: 45 },
  { day: 'Thu', sales: 67000, profit: 20100, orders: 61 },
  { day: 'Fri', sales: 75000, profit: 22500, orders: 68 },
  { day: 'Sat', sales: 93000, profit: 27900, orders: 84 },
  { day: 'Sun', sales: 48000, profit: 14400, orders: 43 },
];

const purchaseData = [
  { month: 'Jan', purchases: 210000, returns: 8000 },
  { month: 'Feb', purchases: 185000, returns: 5000 },
  { month: 'Mar', purchases: 320000, returns: 12000 },
  { month: 'Apr', purchases: 275000, returns: 9000 },
  { month: 'May', purchases: 345000, returns: 11000 },
  { month: 'Jun', purchases: 390000, returns: 14000 },
];

const topProducts = [
  { rank: 1, name: 'Basmati Rice 5kg', category: 'Grocery', qty: 342, revenue: 102600, margin: 30 },
  { rank: 2, name: 'Amul Butter 500g', category: 'Dairy', qty: 289, revenue: 86700, margin: 20 },
  { rank: 3, name: 'Surf Excel 1kg', category: 'Detergent', qty: 241, revenue: 72300, margin: 30 },
  { rank: 4, name: 'Tata Salt 1kg', category: 'Grocery', qty: 198, revenue: 19800, margin: 20 },
  { rank: 5, name: 'Maggi Noodles 70g', category: 'Instant Food', qty: 456, revenue: 68400, margin: 20 },
  { rank: 6, name: 'Parle-G Biscuits', category: 'Snacks', qty: 623, revenue: 62300, margin: 20 },
  { rank: 7, name: 'Dettol Soap 75g', category: 'Personal Care', qty: 315, revenue: 47250, margin: 30 },
];

const paymentData = [
  { name: 'UPI', value: 42, color: '#6366f1' },
  { name: 'Cash', value: 28, color: '#10b981' },
  { name: 'Card', value: 18, color: '#f59e0b' },
  { name: 'Credit', value: 12, color: '#ef4444' },
];

const inventoryData = [
  { category: 'Grocery', items: 145, value: 284000, lowStock: 12 },
  { category: 'Dairy', items: 38, value: 95000, lowStock: 5 },
  { category: 'Personal Care', items: 72, value: 178000, lowStock: 8 },
  { category: 'Beverages', items: 56, value: 134000, lowStock: 3 },
  { category: 'Snacks', items: 91, value: 156000, lowStock: 15 },
];

const expenseData = [
  { name: 'Rent', value: 35, color: '#6366f1', amount: 35000 },
  { name: 'Salaries', value: 28, color: '#8b5cf6', amount: 28000 },
  { name: 'Utilities', value: 12, color: '#f59e0b', amount: 12000 },
  { name: 'Logistics', value: 15, color: '#10b981', amount: 15000 },
  { name: 'Marketing', value: 10, color: '#3b82f6', amount: 10000 },
];

const gstData = [
  { month: 'Jan', output: 57600, input: 37800, net: 19800 },
  { month: 'Feb', output: 51300, input: 33300, net: 18000 },
  { month: 'Mar', output: 73800, input: 57600, net: 16200 },
  { month: 'Apr', output: 67500, input: 49500, net: 18000 },
  { month: 'May', output: 82800, input: 62100, net: 20700 },
  { month: 'Jun', output: 93600, input: 70200, net: 23400 },
];

const customerData = [
  { name: 'Rajesh Kumar', orders: 42, spend: 84000, lastVisit: '2 days ago', type: 'Wholesale' },
  { name: 'Sunita Sharma', orders: 38, spend: 61200, lastVisit: '1 day ago', type: 'Retail' },
  { name: 'Vijay Traders', orders: 29, spend: 145000, lastVisit: '5 days ago', type: 'Wholesale' },
  { name: 'Priya Stores', orders: 51, spend: 98000, lastVisit: 'Today', type: 'Retail' },
  { name: 'Mohan Electronics', orders: 17, spend: 212000, lastVisit: '3 days ago', type: 'Wholesale' },
];

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

type ReportTab = 'Sales' | 'Purchases' | 'Inventory' | 'Expenses' | 'GST' | 'Customers';
type DateRange = 'Today' | 'This Week' | 'This Month' | 'Last Month' | 'Custom';

// ─────────────────────────────────────────────────────────────────────────────
// Sub Components
// ─────────────────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  trend,
  trendVal,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ElementType;
  trend?: 'up' | 'down';
  trendVal?: string;
  color: string;
}) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
          {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      {trend && trendVal && (
        <div className="flex items-center gap-1 mt-3">
          {trend === 'up' ? (
            <ArrowUpRight className="w-4 h-4 text-emerald-500" />
          ) : (
            <ArrowDownRight className="w-4 h-4 text-red-500" />
          )}
          <span className={`text-xs font-semibold ${trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
            {trendVal}
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500 ml-1">vs last period</span>
        </div>
      )}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 shadow-lg">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} className="text-sm font-bold" style={{ color: entry.color }}>
            {entry.name}: {typeof entry.value === 'number' && entry.value > 1000 ? `\u20B9${entry.value.toLocaleString('en-IN')}` : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ─────────────────────────────────────────────────────────────────────────────
// Tab Content Components
// ─────────────────────────────────────────────────────────────────────────────

function SalesTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Sales" value="&#8377;4,34,000" sub="This week" icon={DollarSign} trend="up" trendVal="+18.4%" color="bg-indigo-500" />
        <StatCard label="Total Profit" value="&#8377;1,30,200" sub="30% margin" icon={TrendingUp} trend="up" trendVal="+12.1%" color="bg-emerald-500" />
        <StatCard label="Transactions" value="391" sub="Avg 56/day" icon={ShoppingBag} trend="up" trendVal="+8.7%" color="bg-amber-500" />
        <StatCard label="Avg Order Value" value="&#8377;1,110" sub="Per transaction" icon={BarChart2} trend="down" trendVal="-2.3%" color="bg-purple-500" />
      </div>

      {/* Sales Trend */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Sales Trend</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Daily sales &amp; profit this week</p>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={salesTrendData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }} />
            <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorSales)" name="Sales" dot={{ r: 4, fill: '#6366f1' }} activeDot={{ r: 6 }} />
            <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2.5} fill="url(#colorProfit)" name="Profit" dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Products Table */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Top Products</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">By revenue this period</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-900/50">
                <tr>
                  {['#', 'Product', 'Category', 'Qty', 'Revenue', 'Margin'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {topProducts.map((p) => (
                  <tr key={p.rank} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-bold text-slate-400">#{p.rank}</td>
                    <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-white">{p.name}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium">{p.category}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">{p.qty}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white">&#8377;{p.revenue.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 min-w-[40px]">
                          <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${p.margin}%` }} />
                        </div>
                        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{p.margin}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Breakdown */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">Payment Methods</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Breakdown by mode</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={paymentData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {paymentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => [`${value}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2.5 mt-2">
            {paymentData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-slate-600 dark:text-slate-300">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PurchasesTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Purchases" value="&#8377;3,90,000" sub="This month" icon={ShoppingBag} trend="up" trendVal="+13.0%" color="bg-purple-500" />
        <StatCard label="Purchase Returns" value="&#8377;14,000" sub="3.6% return rate" icon={TrendingDown} trend="down" trendVal="-5.2%" color="bg-red-500" />
        <StatCard label="Suppliers" value="24" sub="Active vendors" icon={Users} trend="up" trendVal="+2 new" color="bg-blue-500" />
        <StatCard label="Avg Purchase" value="&#8377;16,250" sub="Per order" icon={BarChart2} trend="up" trendVal="+4.1%" color="bg-amber-500" />
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Purchases vs Returns</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={purchaseData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }} />
            <Line type="monotone" dataKey="purchases" stroke="#8b5cf6" strokeWidth={2.5} name="Purchases" dot={{ r: 4 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="returns" stroke="#ef4444" strokeWidth={2.5} name="Returns" dot={{ r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function InventoryTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total SKUs" value="402" sub="Across all categories" icon={Package} trend="up" trendVal="+15 new" color="bg-teal-500" />
        <StatCard label="Inventory Value" value="&#8377;8,47,000" sub="At cost price" icon={DollarSign} trend="up" trendVal="+6.2%" color="bg-indigo-500" />
        <StatCard label="Low Stock Items" value="43" sub="Need reorder" icon={TrendingDown} trend="down" trendVal="+8 items" color="bg-red-500" />
        <StatCard label="Out of Stock" value="7" sub="Critical items" icon={TrendingDown} trend="down" trendVal="+2 items" color="bg-orange-500" />
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Inventory by Category</h3>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50 dark:bg-slate-900/50">
            <tr>
              {['Category', 'Items', 'Value', 'Low Stock'].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {inventoryData.map((row) => (
              <tr key={row.category} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{row.category}</td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{row.items}</td>
                <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">&#8377;{row.value.toLocaleString('en-IN')}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${row.lowStock > 10 ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'}`}>
                    {row.lowStock} items
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ExpensesTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Expenses" value="&#8377;1,00,000" sub="This month" icon={TrendingDown} trend="up" trendVal="+5.0%" color="bg-red-500" />
        <StatCard label="Rent" value="&#8377;35,000" sub="Fixed cost" icon={DollarSign} color="bg-purple-500" />
        <StatCard label="Salaries" value="&#8377;28,000" sub="3 employees" icon={Users} color="bg-blue-500" />
        <StatCard label="Net Margin" value="18.4%" sub="After all expenses" icon={TrendingUp} trend="up" trendVal="+1.2%" color="bg-emerald-500" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Expense Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={expenseData} cx="50%" cy="50%" outerRadius={90} paddingAngle={3} dataKey="value">
                {expenseData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(value: any) => [`${value}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-5">Expense Details</h3>
          <div className="space-y-4">
            {expenseData.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-slate-700 dark:text-slate-300">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">&#8377;{item.amount.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full transition-all duration-500" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function GSTTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Output GST" value="&#8377;93,600" sub="Collected from sales" icon={TrendingUp} trend="up" trendVal="+13.0%" color="bg-indigo-500" />
        <StatCard label="Input GST" value="&#8377;70,200" sub="Paid on purchases" icon={TrendingDown} trend="up" trendVal="+9.4%" color="bg-amber-500" />
        <StatCard label="Net GST Payable" value="&#8377;23,400" sub="To be filed" icon={DollarSign} trend="up" trendVal="+17.1%" color="bg-red-500" />
        <StatCard label="GSTR-1 Due" value="11 Days" sub="Next: Jul 11" icon={Calendar} color="bg-blue-500" />
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">GST Summary (6 Months)</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={gstData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }} />
            <Line type="monotone" dataKey="output" stroke="#6366f1" strokeWidth={2.5} name="Output GST" dot={{ r: 4 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="input" stroke="#f59e0b" strokeWidth={2.5} name="Input GST" dot={{ r: 4 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="net" stroke="#ef4444" strokeWidth={2.5} name="Net Payable" dot={{ r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function CustomersTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Customers" value="1,284" sub="Registered" icon={Users} trend="up" trendVal="+42 new" color="bg-indigo-500" />
        <StatCard label="Repeat Customers" value="68%" sub="Retention rate" icon={TrendingUp} trend="up" trendVal="+3.2%" color="bg-emerald-500" />
        <StatCard label="Pending Dues" value="&#8377;84,500" sub="From 12 customers" icon={DollarSign} trend="down" trendVal="-12k" color="bg-red-500" />
        <StatCard label="Avg Spend" value="&#8377;2,340" sub="Per customer" icon={BarChart2} trend="up" trendVal="+8.5%" color="bg-purple-500" />
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Top Customers</h3>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50 dark:bg-slate-900/50">
            <tr>
              {['Customer', 'Orders', 'Total Spend', 'Last Visit', 'Type'].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {customerData.map((c) => (
              <tr key={c.name} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                      {c.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{c.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{c.orders}</td>
                <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">&#8377;{c.spend.toLocaleString('en-IN')}</td>
                <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{c.lastVisit}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${c.type === 'Wholesale' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'}`}>
                    {c.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────────────────────────

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState<ReportTab>('Sales');
  const [dateRange, setDateRange] = useState<DateRange>('This Week');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const tabs: ReportTab[] = ['Sales', 'Purchases', 'Inventory', 'Expenses', 'GST', 'Customers'];
  const dateRanges: DateRange[] = ['Today', 'This Week', 'This Month', 'Last Month', 'Custom'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reports &amp; Analytics</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Deep insights into your business performance</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 text-sm font-semibold transition-colors border border-red-200 dark:border-red-800">
            <FileText className="w-4 h-4" />
            PDF
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-sm font-semibold transition-colors border border-emerald-200 dark:border-emerald-800">
            <FileSpreadsheet className="w-4 h-4" />
            Excel
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-sm font-semibold transition-colors border border-blue-200 dark:border-blue-800">
            <Table className="w-4 h-4" />
            CSV
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            Export All
          </button>
        </div>
      </div>

      {/* Tabs + Date Range */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1 flex-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="relative">
          <div className="flex items-center gap-1 bg-white dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-slate-700">
            {dateRanges.map((dr) => (
              <button
                key={dr}
                onClick={() => { setDateRange(dr); setShowDatePicker(dr === 'Custom'); }}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                  dateRange === dr
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {dr}
              </button>
            ))}
          </div>
          {showDatePicker && (
            <div className="absolute right-0 top-full mt-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl p-4 z-20 flex gap-3 items-end">
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">From</label>
                <input type="date" className="text-sm border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">To</label>
                <input type="date" className="text-sm border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <button className="px-4 py-1.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors">Apply</button>
            </div>
          )}
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-up">
        {activeTab === 'Sales' && <SalesTab />}
        {activeTab === 'Purchases' && <PurchasesTab />}
        {activeTab === 'Inventory' && <InventoryTab />}
        {activeTab === 'Expenses' && <ExpensesTab />}
        {activeTab === 'GST' && <GSTTab />}
        {activeTab === 'Customers' && <CustomersTab />}
      </div>
    </div>
  );
}
