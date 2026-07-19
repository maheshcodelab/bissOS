'use client';

import { motion } from 'framer-motion';
import {
  TrendingUp,
  BarChart2,
  Wallet,
  Banknote,
  Smartphone,
  CreditCard,
  AlertCircle,
  Package,
  ShoppingCart,
  UserPlus,
  Receipt,
  Truck,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const salesTrendData = [
  { day: 'Mon', sales: 42500 },
  { day: 'Tue', sales: 58200 },
  { day: 'Wed', sales: 47800 },
  { day: 'Thu', sales: 63400 },
  { day: 'Fri', sales: 71200 },
  { day: 'Sat', sales: 89600 },
  { day: 'Sun', sales: 52300 },
];

const paymentMethodData = [
  { name: 'Cash', value: 38500, color: '#10b981' },
  { name: 'UPI', value: 27300, color: '#8b5cf6' },
  { name: 'Credit', value: 14200, color: '#f97316' },
  { name: 'Card', value: 8400, color: '#3b82f6' },
];

const topProductsData = [
  { name: 'Rice 25kg', sales: 142 },
  { name: 'Cooking Oil', sales: 98 },
  { name: 'Sugar 5kg', sales: 87 },
  { name: 'Wheat Flour', sales: 74 },
  { name: 'Dal 1kg', sales: 61 },
];

const recentSales = [
  {
    id: 'INV-2024-0892',
    customer: 'Ramesh Traders',
    amount: 12450,
    method: 'UPI',
    status: 'Paid',
    time: '2 min ago',
  },
  {
    id: 'INV-2024-0891',
    customer: 'Suresh & Sons',
    amount: 8320,
    method: 'Cash',
    status: 'Paid',
    time: '18 min ago',
  },
  {
    id: 'INV-2024-0890',
    customer: 'Priya Store',
    amount: 5670,
    method: 'Credit',
    status: 'Pending',
    time: '45 min ago',
  },
  {
    id: 'INV-2024-0889',
    customer: 'Kiran Mart',
    amount: 23100,
    method: 'UPI',
    status: 'Paid',
    time: '1 hr ago',
  },
  {
    id: 'INV-2024-0888',
    customer: 'Meena Wholesale',
    amount: 41800,
    method: 'Credit',
    status: 'Partial',
    time: '2 hr ago',
  },
];

const lowStockItems = [
  { name: 'Basmati Rice 10kg', stock: 3, min: 10, unit: 'bags' },
  { name: 'Sunflower Oil 1L', stock: 5, min: 20, unit: 'btls' },
  { name: 'Toor Dal 500g', stock: 2, min: 15, unit: 'pkts' },
  { name: 'Salt 1kg', stock: 7, min: 25, unit: 'pkts' },
  { name: 'Turmeric Powder', stock: 1, min: 10, unit: 'pkts' },
];

// ─── KPI Cards Data ───────────────────────────────────────────────────────────

const kpiCards = [
  {
    label: "Today's Sales",
    value: '₹88,420',
    change: '+12.4%',
    up: true,
    icon: TrendingUp,
    gradient: 'from-green-500 to-emerald-600',
    bg: 'bg-green-50 dark:bg-green-950/40',
    iconBg: 'bg-green-500',
    textColor: 'text-green-700 dark:text-green-400',
    borderColor: 'border-green-200 dark:border-green-800',
  },
  {
    label: "Today's Profit",
    value: '₹21,350',
    change: '+8.7%',
    up: true,
    icon: BarChart2,
    gradient: 'from-indigo-500 to-violet-600',
    bg: 'bg-indigo-50 dark:bg-indigo-950/40',
    iconBg: 'bg-indigo-500',
    textColor: 'text-indigo-700 dark:text-indigo-400',
    borderColor: 'border-indigo-200 dark:border-indigo-800',
  },
  {
    label: "Today's Expenses",
    value: '₹9,800',
    change: '-3.2%',
    up: false,
    icon: Wallet,
    gradient: 'from-red-500 to-rose-600',
    bg: 'bg-red-50 dark:bg-red-950/40',
    iconBg: 'bg-red-500',
    textColor: 'text-red-700 dark:text-red-400',
    borderColor: 'border-red-200 dark:border-red-800',
  },
  {
    label: 'Cash Collection',
    value: '₹38,500',
    change: '+5.1%',
    up: true,
    icon: Banknote,
    gradient: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    iconBg: 'bg-emerald-500',
    textColor: 'text-emerald-700 dark:text-emerald-400',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
  },
  {
    label: 'UPI Collection',
    value: '₹27,300',
    change: '+18.3%',
    up: true,
    icon: Smartphone,
    gradient: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50 dark:bg-violet-950/40',
    iconBg: 'bg-violet-500',
    textColor: 'text-violet-700 dark:text-violet-400',
    borderColor: 'border-violet-200 dark:border-violet-800',
  },
  {
    label: 'Credit Sales',
    value: '₹14,200',
    change: '+2.8%',
    up: true,
    icon: CreditCard,
    gradient: 'from-orange-500 to-amber-600',
    bg: 'bg-orange-50 dark:bg-orange-950/40',
    iconBg: 'bg-orange-500',
    textColor: 'text-orange-700 dark:text-orange-400',
    borderColor: 'border-orange-200 dark:border-orange-800',
  },
  {
    label: 'Pending Credit',
    value: '₹64,750',
    change: '+6.5%',
    up: false,
    icon: AlertCircle,
    gradient: 'from-yellow-500 to-amber-500',
    bg: 'bg-yellow-50 dark:bg-yellow-950/40',
    iconBg: 'bg-yellow-500',
    textColor: 'text-yellow-700 dark:text-yellow-400',
    borderColor: 'border-yellow-200 dark:border-yellow-800',
  },
  {
    label: 'Low Stock Items',
    value: '5 Items',
    change: '+2 new',
    up: false,
    icon: Package,
    gradient: 'from-red-600 to-pink-600',
    bg: 'bg-pink-50 dark:bg-pink-950/40',
    iconBg: 'bg-pink-600',
    textColor: 'text-pink-700 dark:text-pink-400',
    borderColor: 'border-pink-200 dark:border-pink-800',
  },
];

const quickActions = [
  { label: 'New Sale', icon: ShoppingCart, href: '/sales/new', color: 'bg-green-500 hover:bg-green-600' },
  { label: 'Add Product', icon: Package, href: '/inventory/new', color: 'bg-blue-500 hover:bg-blue-600' },
  { label: 'Add Customer', icon: UserPlus, href: '/customers/new', color: 'bg-violet-500 hover:bg-violet-600' },
  { label: 'Record Expense', icon: Receipt, href: '/expenses/new', color: 'bg-orange-500 hover:bg-orange-600' },
  { label: 'New Purchase', icon: Truck, href: '/purchases/new', color: 'bg-indigo-500 hover:bg-indigo-600' },
  { label: 'View Reports', icon: BarChart3, href: '/reports', color: 'bg-pink-500 hover:bg-pink-600' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function getFormattedDate() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function getStatusStyle(status: string) {
  switch (status) {
    case 'Paid':
      return 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400';
    case 'Pending':
      return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400';
    case 'Partial':
      return 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400';
    default:
      return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
  }
}

function getMethodStyle(method: string) {
  switch (method) {
    case 'Cash':
      return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400';
    case 'UPI':
      return 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400';
    case 'Credit':
      return 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400';
    case 'Card':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400';
    default:
      return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
  }
}

// ─── Custom Tooltips ──────────────────────────────────────────────────────────

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

const CustomLineTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl px-4 py-3">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{label}</p>
        <p className="text-base font-bold text-slate-900 dark:text-white">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

const CustomBarTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl px-4 py-3">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{label}</p>
        <p className="text-base font-bold text-slate-900 dark:text-white">{payload[0].value} units</p>
      </div>
    );
  }
  return null;
};

// ─── Animation Variants ───────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as any } },
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const greeting = getGreeting();
  const formattedDate = getFormattedDate();

  return (
    <div className="space-y-8 pb-10">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' as any }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="text-2xl">👋</span>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {greeting}, Mahesh
            </h1>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 pl-9">{formattedDate}</p>
        </div>
        <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Live Dashboard</span>
        </div>
      </motion.div>

      {/* ── KPI Cards ──────────────────────────────────────────────────────── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              variants={cardVariants}
              whileHover={{ y: -4, scale: 1.015 }}
              className={`relative overflow-hidden rounded-2xl border ${card.borderColor} ${card.bg} p-5 shadow-sm cursor-pointer group transition-shadow hover:shadow-lg`}
            >
              {/* Decorative gradient blob */}
              <div
                className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${card.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}
              />

              <div className="flex items-start justify-between mb-4">
                <div className={`p-2.5 rounded-xl ${card.iconBg} shadow-md`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span
                  className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-full ${
                    card.up
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400'
                      : 'bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400'
                  }`}
                >
                  {card.up ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  {card.change}
                </span>
              </div>

              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">{card.label}</p>
              <p className={`text-2xl font-extrabold ${card.textColor} tracking-tight`}>
                {card.value}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">vs yesterday</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ── Quick Actions ───────────────────────────────────────────────────── */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Quick Actions</h2>
          <span className="text-xs text-slate-400 dark:text-slate-500">Shortcuts to common tasks</span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.label}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                className={`flex flex-col items-center gap-2.5 p-4 rounded-xl ${action.color} text-white shadow-sm transition-all duration-200 group`}
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-center leading-tight">{action.label}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* ── Charts Row ──────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Sales Trend – Line Chart */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Sales Trend</h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Last 7 days performance</p>
            </div>
            <div className="flex items-center gap-1.5 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg px-3 py-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
              <span className="text-xs font-semibold text-green-700 dark:text-green-400">+14.2% this week</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={salesTrendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`}
                width={45}
              />
              <Tooltip content={<CustomLineTooltip />} />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 5, stroke: '#fff' }}
                activeDot={{ r: 7, stroke: '#10b981', strokeWidth: 2, fill: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Revenue by Payment Method – Donut Chart */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6"
        >
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Payment Methods</h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Revenue split today</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={paymentMethodData}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                {paymentMethodData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: any) => [formatCurrency(Number(value)), '']}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  fontSize: '13px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {paymentMethodData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Products – Bar Chart */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.15 }}
        className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Top Selling Products</h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Best performers by units sold today</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={topProductsData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }} barSize={36}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.9} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              width={30}
            />
            <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(99,102,241,0.06)' }} />
            <Bar dataKey="sales" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* ── Bottom Row: Recent Sales + Low Stock ────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Recent Sales Table */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Recent Sales</h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Last 5 transactions</p>
            </div>
            <button className="flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-700/40">
                  <th className="text-left text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide px-6 py-3">Invoice</th>
                  <th className="text-left text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide px-3 py-3">Customer</th>
                  <th className="text-right text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide px-3 py-3">Amount</th>
                  <th className="text-center text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide px-3 py-3">Method</th>
                  <th className="text-center text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide px-3 py-3">Status</th>
                  <th className="text-right text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide px-6 py-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {recentSales.map((sale, i) => (
                  <motion.tr
                    key={sale.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.35 }}
                    className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-3.5">
                      <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {sale.id}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="font-medium text-slate-700 dark:text-slate-300 text-sm">{sale.customer}</span>
                    </td>
                    <td className="px-3 py-3.5 text-right">
                      <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(sale.amount)}</span>
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${getMethodStyle(sale.method)}`}>
                        {sale.method}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusStyle(sale.status)}`}>
                        {sale.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <span className="text-xs text-slate-400 dark:text-slate-500">{sale.time}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Low Stock Alerts */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.25 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-red-100 dark:bg-red-900/40 rounded-lg">
                <Package className="w-4 h-4 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Low Stock</h2>
                <p className="text-xs text-slate-400 dark:text-slate-500">Items needing reorder</p>
              </div>
            </div>
            <span className="bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-xs font-bold px-2.5 py-1 rounded-full">
              {lowStockItems.length}
            </span>
          </div>

          <div className="p-4 space-y-3">
            {lowStockItems.map((item, i) => {
              const pct = Math.round((item.stock / item.min) * 100);
              const barColor =
                pct < 30
                  ? 'bg-red-500'
                  : pct < 60
                  ? 'bg-orange-400'
                  : 'bg-yellow-400';

              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.35 }}
                  className="bg-slate-50 dark:bg-slate-700/40 rounded-xl p-3.5 border border-slate-100 dark:border-slate-700 hover:border-red-200 dark:hover:border-red-800 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-tight pr-2">
                      {item.name}
                    </p>
                    <span className="text-xs font-bold text-red-600 dark:text-red-400 whitespace-nowrap">
                      {item.stock} {item.unit}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(pct, 100)}%` }}
                        transition={{ delay: 0.4 + i * 0.07, duration: 0.6, ease: 'easeOut' }}
                        className={`h-full rounded-full ${barColor}`}
                      />
                    </div>
                    <span className="text-xs text-slate-400 dark:text-slate-500 w-10 text-right">
                      Min {item.min}
                    </span>
                  </div>
                </motion.div>
              );
            })}

            <button className="w-full mt-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 border border-dashed border-red-200 dark:border-red-800 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
              <Truck className="w-3.5 h-3.5" />
              Create Purchase Order
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
