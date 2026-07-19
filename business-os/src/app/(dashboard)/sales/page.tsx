'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingCart,
  Plus,
  Search,
  Filter,
  Eye,
  Printer,
  TrendingUp,
  Calendar,
  CreditCard,
  Receipt,
  ChevronDown,
  IndianRupee,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type PaymentMethod = 'Cash' | 'UPI' | 'Card' | 'Credit';
type SaleStatus = 'COMPLETED' | 'PENDING' | 'CANCELLED';

interface SaleItem {
  name: string;
  qty: number;
}

interface Sale {
  id: string;
  invoice: string;
  date: string;
  time: string;
  customer: string;
  items: SaleItem[];
  amount: number;
  payment: PaymentMethod;
  status: SaleStatus;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_SALES: Sale[] = [
  {
    id: '1',
    invoice: 'INV-2026-0112',
    date: '28 Jun 2026',
    time: '14:32',
    customer: 'Rahul Sharma',
    items: [{ name: 'Basmati Rice 5kg', qty: 2 }, { name: 'Toor Dal 1kg', qty: 3 }],
    amount: 1245.0,
    payment: 'UPI',
    status: 'COMPLETED',
  },
  {
    id: '2',
    invoice: 'INV-2026-0111',
    date: '28 Jun 2026',
    time: '13:15',
    customer: 'Priya Menon',
    items: [{ name: 'Sunflower Oil 1L', qty: 2 }, { name: 'Sugar 1kg', qty: 1 }],
    amount: 387.5,
    payment: 'Cash',
    status: 'COMPLETED',
  },
  {
    id: '3',
    invoice: 'INV-2026-0110',
    date: '28 Jun 2026',
    time: '11:50',
    customer: 'Anil Kumar',
    items: [{ name: 'Atta 10kg', qty: 1 }, { name: 'Ghee 500g', qty: 2 }],
    amount: 920.0,
    payment: 'Card',
    status: 'PENDING',
  },
  {
    id: '4',
    invoice: 'INV-2026-0109',
    date: '28 Jun 2026',
    time: '10:05',
    customer: 'Sunita Devi',
    items: [{ name: 'Detergent Powder', qty: 1 }, { name: 'Soap Bar ×6', qty: 1 }],
    amount: 245.0,
    payment: 'UPI',
    status: 'COMPLETED',
  },
  {
    id: '5',
    invoice: 'INV-2026-0108',
    date: '27 Jun 2026',
    time: '18:40',
    customer: 'Mohammed Irfan',
    items: [{ name: 'Chicken 1kg', qty: 2 }, { name: 'Masala Mix', qty: 3 }],
    amount: 680.0,
    payment: 'Cash',
    status: 'COMPLETED',
  },
  {
    id: '6',
    invoice: 'INV-2026-0107',
    date: '27 Jun 2026',
    time: '16:20',
    customer: 'Kavitha Nair',
    items: [{ name: 'Coconut Oil 1L', qty: 1 }, { name: 'Curry Leaves', qty: 2 }],
    amount: 310.0,
    payment: 'UPI',
    status: 'CANCELLED',
  },
  {
    id: '7',
    invoice: 'INV-2026-0106',
    date: '27 Jun 2026',
    time: '14:00',
    customer: 'Rajesh Patel',
    items: [{ name: 'Biscuits Assorted', qty: 5 }, { name: 'Tea 250g', qty: 2 }],
    amount: 472.0,
    payment: 'Credit',
    status: 'PENDING',
  },
  {
    id: '8',
    invoice: 'INV-2026-0105',
    date: '27 Jun 2026',
    time: '11:30',
    customer: 'Lakshmi Reddy',
    items: [{ name: 'Vegetables Bundle', qty: 1 }, { name: 'Fruits Basket', qty: 1 }],
    amount: 560.0,
    payment: 'Cash',
    status: 'COMPLETED',
  },
  {
    id: '9',
    invoice: 'INV-2026-0104',
    date: '26 Jun 2026',
    time: '19:10',
    customer: 'Deepak Singh',
    items: [{ name: 'Cold Drinks ×6', qty: 2 }, { name: 'Chips Assorted', qty: 4 }],
    amount: 398.0,
    payment: 'UPI',
    status: 'COMPLETED',
  },
  {
    id: '10',
    invoice: 'INV-2026-0103',
    date: '26 Jun 2026',
    time: '15:45',
    customer: 'Anitha Krishnan',
    items: [{ name: 'Idli Rice 5kg', qty: 1 }, { name: 'Urad Dal 1kg', qty: 2 }],
    amount: 675.0,
    payment: 'Card',
    status: 'COMPLETED',
  },
  {
    id: '11',
    invoice: 'INV-2026-0102',
    date: '26 Jun 2026',
    time: '12:00',
    customer: 'Vijay Chandra',
    items: [{ name: 'Mobile Recharge Card', qty: 1 }],
    amount: 100.0,
    payment: 'Cash',
    status: 'CANCELLED',
  },
  {
    id: '12',
    invoice: 'INV-2026-0101',
    date: '25 Jun 2026',
    time: '09:20',
    customer: 'Meena Iyer',
    items: [{ name: 'Washing Machine Powder', qty: 2 }, { name: 'Fabric Softener', qty: 1 }],
    amount: 850.0,
    payment: 'UPI',
    status: 'COMPLETED',
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<SaleStatus, { label: string; className: string }> = {
  COMPLETED: {
    label: 'Completed',
    className:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  },
  PENDING: {
    label: 'Pending',
    className:
      'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  },
  CANCELLED: {
    label: 'Cancelled',
    className:
      'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
  },
};

const PAYMENT_CONFIG: Record<PaymentMethod, { className: string }> = {
  Cash: { className: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  UPI: { className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
  Card: { className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' },
  Credit: { className: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' },
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function SalesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<SaleStatus | 'ALL'>('ALL');
  const [paymentFilter, setPaymentFilter] = useState<PaymentMethod | 'ALL'>('ALL');

  const todaySales = MOCK_SALES.filter(
    (s) => s.date === '28 Jun 2026' && s.status === 'COMPLETED'
  ).reduce((sum, s) => sum + s.amount, 0);

  const weekSales = MOCK_SALES.filter((s) => s.status === 'COMPLETED').reduce(
    (sum, s) => sum + s.amount,
    0
  );

  const monthSales = weekSales + 45230.5;
  const totalTx = MOCK_SALES.length;

  const filtered = MOCK_SALES.filter((sale) => {
    const matchSearch =
      sale.customer.toLowerCase().includes(search.toLowerCase()) ||
      sale.invoice.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || sale.status === statusFilter;
    const matchPayment = paymentFilter === 'ALL' || sale.payment === paymentFilter;
    return matchSearch && matchStatus && matchPayment;
  });

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* ── Header ── */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Sales History
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Track and manage all your sales transactions
          </p>
        </div>
        <Link
          href="/pos"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
        >
          <Plus className="h-4 w-4" />
          New Sale
        </Link>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Today's Sales",
            value: formatCurrency(todaySales),
            icon: ShoppingCart,
            color: 'text-indigo-600 dark:text-indigo-400',
            bg: 'bg-indigo-50 dark:bg-indigo-900/20',
          },
          {
            label: 'This Week',
            value: formatCurrency(weekSales),
            icon: TrendingUp,
            color: 'text-emerald-600 dark:text-emerald-400',
            bg: 'bg-emerald-50 dark:bg-emerald-900/20',
          },
          {
            label: 'This Month',
            value: formatCurrency(monthSales),
            icon: Calendar,
            color: 'text-violet-600 dark:text-violet-400',
            bg: 'bg-violet-50 dark:bg-violet-900/20',
          },
          {
            label: 'Total Transactions',
            value: totalTx.toString(),
            icon: Receipt,
            color: 'text-amber-600 dark:text-amber-400',
            bg: 'bg-amber-50 dark:bg-amber-900/20',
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
            <p className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Filter Row ── */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by customer or invoice..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
          />
        </div>

        {/* Payment Method */}
        <div className="relative">
          <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value as PaymentMethod | 'ALL')}
            className="appearance-none rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-8 text-sm text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
          >
            <option value="ALL">All Payments</option>
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
            <option value="Credit">Credit</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        </div>

        {/* Status */}
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as SaleStatus | 'ALL')}
            className="appearance-none rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-8 text-sm text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
          >
            <option value="ALL">All Status</option>
            <option value="COMPLETED">Completed</option>
            <option value="PENDING">Pending</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* ── Sales Table ── */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-700/50">
                {['Invoice #', 'Date / Time', 'Customer', 'Items', 'Amount', 'Payment', 'Status', 'Actions'].map(
                  (h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center text-gray-500 dark:text-gray-400"
                  >
                    No sales found matching your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((sale) => {
                  const status = STATUS_CONFIG[sale.status];
                  const payment = PAYMENT_CONFIG[sale.payment];
                  return (
                    <tr
                      key={sale.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                    >
                      {/* Invoice */}
                      <td className="px-4 py-3">
                        <span className="font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                          {sale.invoice}
                        </span>
                      </td>
                      {/* Date/Time */}
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900 dark:text-white">
                          {sale.date}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {sale.time}
                        </p>
                      </td>
                      {/* Customer */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                            {sale.customer.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {sale.customer}
                          </span>
                        </div>
                      </td>
                      {/* Items */}
                      <td className="px-4 py-3">
                        <div className="space-y-0.5">
                          {sale.items.slice(0, 2).map((item, i) => (
                            <p
                              key={i}
                              className="truncate max-w-[160px] text-xs text-gray-600 dark:text-gray-300"
                            >
                              {item.qty}× {item.name}
                            </p>
                          ))}
                          {sale.items.length > 2 && (
                            <p className="text-xs text-gray-400">
                              +{sale.items.length - 2} more
                            </p>
                          )}
                        </div>
                      </td>
                      {/* Amount */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 font-semibold text-gray-900 dark:text-white">
                          <IndianRupee className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                          {sale.amount.toFixed(2)}
                        </div>
                      </td>
                      {/* Payment */}
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${payment.className}`}
                        >
                          {sale.payment}
                        </span>
                      </td>
                      {/* Status */}
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </td>
                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            title="View"
                            className="rounded-md p-1.5 text-gray-500 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-900/30 dark:hover:text-indigo-400 transition-colors"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            title="Print"
                            className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-gray-300 transition-colors"
                          >
                            <Printer className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="border-t border-gray-200 px-4 py-3 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Showing{' '}
            <span className="font-medium text-gray-700 dark:text-gray-200">
              {filtered.length}
            </span>{' '}
            of{' '}
            <span className="font-medium text-gray-700 dark:text-gray-200">
              {MOCK_SALES.length}
            </span>{' '}
            transactions
          </p>
        </div>
      </div>
    </div>
  );
}
