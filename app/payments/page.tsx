'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { getTransactions, type Transaction } from '@/lib/dummy-data';
import { formatKES } from '@/lib/currency';

type StatusFilter = 'All' | 'Held' | 'Released' | 'Refunded';

export default function PaymentsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(getTransactions());
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [withdrawnTotal, setWithdrawnTotal] = useState<number>(0);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Load demo withdrawal ledger
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('withdrawnTotal');
      if (stored) setWithdrawnTotal(Number(stored));
    }
  }, []);

  // Recompute if dummy-data changes elsewhere (e.g., after a booking)
  useEffect(() => {
    setTransactions(getTransactions());
  }, []);

  const totals = useMemo(() => {
    const released = transactions
      .filter(t => t.status === 'released')
      .reduce((sum, t) => sum + t.amount, 0);
    const held = transactions
      .filter(t => t.status === 'held')
      .reduce((sum, t) => sum + t.amount, 0);
    const refunded = transactions
      .filter(t => t.status === 'refunded')
      .reduce((sum, t) => sum + t.amount, 0);

    const available = Math.max(released - withdrawnTotal, 0);
    const totalBalance = available + held; // what you can access now + what is in escrow

    return { released, held, refunded, available, totalBalance };
  }, [transactions, withdrawnTotal]);

  const filteredTxs = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => b.date.getTime() - a.date.getTime());
    if (statusFilter === 'All') return sorted;
    if (statusFilter === 'Held') return sorted.filter(t => t.status === 'held');
    if (statusFilter === 'Released') return sorted.filter(t => t.status === 'released');
    return sorted.filter(t => t.status === 'refunded');
  }, [transactions, statusFilter]);

  const handleWithdraw = async () => {
    if (totals.available <= 0) return;
    setIsWithdrawing(true);
    try {
      // Demo only: store a record locally and zero out available balance
      const now = new Date().toISOString();
      const record = { amount: totals.available, date: now };
      if (typeof window !== 'undefined') {
        const historyRaw = localStorage.getItem('withdrawals');
        const history = historyRaw ? JSON.parse(historyRaw) : [];
        history.push(record);
        localStorage.setItem('withdrawals', JSON.stringify(history));
        const newWithdrawn = withdrawnTotal + totals.available;
        localStorage.setItem('withdrawnTotal', String(newWithdrawn));
        setWithdrawnTotal(newWithdrawn);
      }
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } finally {
      setIsWithdrawing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg border border-blue-200 bg-blue-50 grid place-items-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3L20 7V17L12 21L4 17V7L12 3Z" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round"/>
                  <path d="M8 9L12 11L16 9" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">One4All</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-gray-700 hover:text-gray-900">Home</Link>
              <Link href="/browse" className="text-gray-700 hover:text-gray-900">Browse Services</Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-gray-900">Business Dashboard</Link>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-gray-700 hover:text-gray-900 font-medium">Log In</button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">Sign Up</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Payments</h1>
          <p className="text-blue-100">Track escrow, released funds, and withdraw your available balance</p>
        </div>
      </div>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-20 inset-x-0 flex justify-center px-4 z-50">
          <div className="bg-white border border-green-200 text-green-900 rounded-lg px-4 py-3 shadow-lg">
            Withdrawal successful — funds sent to your payout method (demo)
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Summary Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-6">
            <div className="text-sm text-gray-600 mb-2">Total Balance</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{formatKES(totals.totalBalance)}</div>
            <div className="text-xs text-gray-500">Available + In Escrow</div>
          </div>
          <div className="rounded-2xl border border-cyan-100 bg-white p-6">
            <div className="text-sm text-gray-600 mb-2">In Escrow</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{formatKES(totals.held)}</div>
            <div className="text-xs text-gray-500">Will release after service completion</div>
          </div>
          <div className="rounded-2xl border border-green-100 bg-white p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm text-gray-600">Available to Withdraw</div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">Released</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-4">{formatKES(totals.available)}</div>
            <button 
              onClick={handleWithdraw}
              disabled={totals.available <= 0 || isWithdrawing}
              className={`w-full py-3 rounded-lg font-semibold transition-colors ${totals.available > 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
            >
              {isWithdrawing ? 'Processing…' : 'Withdraw'}
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-6">
          {(['All','Held','Released','Refunded'] as StatusFilter[]).map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${statusFilter === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Transactions List */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <div className="hidden md:grid grid-cols-12 px-6 py-3 text-xs font-semibold text-gray-500 border-b">
            <div className="col-span-4">Customer</div>
            <div className="col-span-3">Category</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-1 text-right">Amount</div>
            <div className="col-span-2 text-right">Status</div>
          </div>
          <div>
            {filteredTxs.map((t) => (
              <div key={t.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-0 px-6 py-4 border-b last:border-b-0 items-center">
                <div className="md:col-span-4">
                  <div className="font-medium text-gray-900">{t.customerName}</div>
                  <div className="text-xs text-gray-500">#{t.id}</div>
                </div>
                <div className="md:col-span-3 text-gray-700">{t.category}</div>
                <div className="md:col-span-2 text-gray-700">{new Date(t.date).toLocaleDateString('en-KE')}</div>
                <div className="md:col-span-1 md:text-right font-semibold text-gray-900">{formatKES(t.amount)}</div>
                <div className="md:col-span-2 md:text-right">
                  {t.status === 'held' && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">In Escrow</span>
                  )}
                  {t.status === 'released' && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Paid</span>
                  )}
                  {t.status === 'refunded' && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-700">Refunded</span>
                  )}
                </div>
              </div>
            ))}
            {filteredTxs.length === 0 && (
              <div className="px-6 py-10 text-center text-gray-600">No transactions to display</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


