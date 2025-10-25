'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { getBookings, getTransactions, getDashboardStats, type Booking, type Transaction } from "@/lib/dummy-data";
import { formatKES } from "@/lib/currency";

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<'appointments' | 'payments' | 'reports' | 'clients'>('appointments');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState({
    totalEarnings: 0,
    pendingAmount: 0,
    totalTransactions: 0,
    completedBookings: 0
  });
  const [statusFilter, setStatusFilter] = useState<'All' | 'Held' | 'Released' | 'Refunded'>('All');
  const [withdrawnTotal, setWithdrawnTotal] = useState<number>(0);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Ensure unique bookings when combining sources
  const dedupeById = (list: Booking[]) => {
    const map = new Map<string, Booking>();
    list.forEach((b) => {
      map.set(b.id, b);
    });
    return Array.from(map.values());
  };

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'payments') setActiveTab('payments');
    if (tab === 'reports') setActiveTab('reports');
    if (tab === 'clients') setActiveTab('clients');
  }, [searchParams]);

  useEffect(() => {
    // Load data from localStorage if available
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('bookings');
      if (stored) {
        const storedBookings = JSON.parse(stored);
        setBookings(dedupeById([...getBookings(), ...storedBookings]));
      } else {
        setBookings(getBookings());
      }
      const withdrawn = localStorage.getItem('withdrawnTotal');
      if (withdrawn) setWithdrawnTotal(Number(withdrawn));
    }

    setTransactions(getTransactions());
    setStats(getDashboardStats());

    // Refresh data every 2 seconds to catch new bookings
    const interval = setInterval(() => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('bookings');
        if (stored) {
          const storedBookings = JSON.parse(stored);
          setBookings(dedupeById([...getBookings(), ...storedBookings]));
        }
      }
      setTransactions(getTransactions());
      setStats(getDashboardStats());
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const paymentTotals = useMemo(() => {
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
    const totalBalance = available + held;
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
    if (paymentTotals.available <= 0) return;
    setIsWithdrawing(true);
    try {
      const now = new Date().toISOString();
      const record = { amount: paymentTotals.available, date: now };
      if (typeof window !== 'undefined') {
        const historyRaw = localStorage.getItem('withdrawals');
        const history = historyRaw ? JSON.parse(historyRaw) : [];
        history.push(record);
        localStorage.setItem('withdrawals', JSON.stringify(history));
        const newWithdrawn = withdrawnTotal + paymentTotals.available;
        localStorage.setItem('withdrawnTotal', String(newWithdrawn));
        setWithdrawnTotal(newWithdrawn);
      }
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } finally {
      setIsWithdrawing(false);
    }
  };

  const releasePayment = (bookingId: string) => {
    // Update booking status
    const updatedBookings = bookings.map(b => 
      b.id === bookingId 
        ? { ...b, status: 'completed' as const, paymentStatus: 'released' as const }
        : b
    );
    setBookings(updatedBookings);
    
    // Update localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('bookings', JSON.stringify(updatedBookings.filter(b => !getBookings().some(gb => gb.id === b.id))));
    }

    // Recalculate stats
    setTimeout(() => {
      setStats(getDashboardStats());
    }, 100);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'confirmed': return 'bg-blue-100 text-blue-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch(status) {
      case 'released': return 'bg-green-100 text-green-700';
      case 'held': return 'bg-orange-100 text-orange-700';
      case 'refunded': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  // Calculate revenue by category
  const revenueByCategory: Record<string, number> = {};
  transactions.forEach(t => {
    if (t.status === 'released') {
      revenueByCategory[t.category] = (revenueByCategory[t.category] || 0) + t.amount;
    }
  });

  // Calculate new clients (bookings from last 30 days)
  const newClients = bookings.filter(b => {
    const bookingDate = new Date(b.createdAt);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return bookingDate >= thirtyDaysAgo;
  }).length;

  const upcomingAppointments = bookings.filter(b => b.status === 'confirmed' || b.status === 'pending');

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 fixed h-screen">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 relative">
              <Image
                src="/logo.png"
                alt="FinMatt Logo"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-900">FinMatt</div>
              <div className="text-xs text-gray-500">Business Dashboard</div>
            </div>
          </Link>
        </div>

        <nav className="px-3">
          <Link 
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2.5 mb-1 bg-gray-100 text-gray-900 rounded-lg font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Dashboard
          </Link>

          <Link
            href="/dashboard/services"
            className="flex items-center gap-3 px-3 py-2.5 mb-1 text-gray-600 hover:bg-gray-50 rounded-lg font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            My Services
          </Link>

          <Link
            href="/dashboard/schedule"
            className="flex items-center gap-3 px-3 py-2.5 mb-1 text-gray-600 hover:bg-gray-50 rounded-lg font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Schedule
          </Link>

          <Link 
            href="/dashboard?tab=payments"
            className="flex items-center gap-3 px-3 py-2.5 mb-1 text-gray-600 hover:bg-gray-50 rounded-lg font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            Payments
          </Link>

          <Link 
            href="/dashboard?tab=reports"
            className="flex items-center gap-3 px-3 py-2.5 mb-1 text-gray-600 hover:bg-gray-50 rounded-lg font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Reports
          </Link>

          <Link 
            href="/dashboard?tab=clients"
            className="flex items-center gap-3 px-3 py-2.5 mb-1 text-gray-600 hover:bg-gray-50 rounded-lg font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Clients
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-3">
          <button className="flex items-center gap-3 px-3 py-2.5 w-full text-left text-gray-600 hover:bg-gray-50 rounded-lg font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="px-8 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex items-center gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold">
                DB
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {/* Earnings this Month */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="text-sm text-gray-600 mb-2">Earnings this Month</div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{formatKES(stats.totalEarnings)}</div>
              <div className="flex items-center text-sm text-green-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                +5.2%
              </div>
            </div>

            {/* Pending Escrow */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="text-sm text-gray-600 mb-2">Pending Escrow</div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{formatKES(stats.pendingAmount)}</div>
              <div className="flex items-center text-sm text-green-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                +1.8%
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="text-sm text-gray-600 mb-2">Upcoming Appointments</div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{upcomingAppointments.length}</div>
              <div className="flex items-center text-sm text-green-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                +10%
              </div>
            </div>

            {/* New Clients */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="text-sm text-gray-600 mb-2">New Clients</div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{newClients}</div>
              <div className="flex items-center text-sm text-red-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                -3%
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Left Section - Appointments and Payments */}
            <div className="lg:col-span-2">
              {/* Tabs and Table */}
              <div className="bg-white rounded-xl border border-gray-200">
                {/* Tabs */}
                <div className="border-b border-gray-200">
                  <div className="flex">
                    <button
                      onClick={() => setActiveTab('appointments')}
                      className={`px-6 py-4 font-medium border-b-2 transition-colors ${
                        activeTab === 'appointments'
                          ? 'border-gray-900 text-gray-900'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Upcoming Appointments
                    </button>
                    <button
                      onClick={() => setActiveTab('payments')}
                      className={`px-6 py-4 font-medium border-b-2 transition-colors ${
                        activeTab === 'payments'
                          ? 'border-gray-900 text-gray-900'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Payments
                    </button>
                    <button
                      onClick={() => setActiveTab('reports')}
                      className={`px-6 py-4 font-medium border-b-2 transition-colors ${
                        activeTab === 'reports'
                          ? 'border-gray-900 text-gray-900'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Reports
                    </button>
                    <button
                      onClick={() => setActiveTab('clients')}
                      className={`px-6 py-4 font-medium border-b-2 transition-colors ${
                        activeTab === 'clients'
                          ? 'border-gray-900 text-gray-900'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Clients
                    </button>
                  </div>
                </div>

                {/* Table Content */}
                <div className="p-6">
                  {activeTab === 'appointments' && (
                    <div>
                      <table className="w-full">
                        <thead>
                          <tr className="text-left text-sm text-gray-500 border-b">
                            <th className="pb-3 font-medium">CLIENT / SERVICE</th>
                            <th className="pb-3 font-medium">DATE & TIME</th>
                            <th className="pb-3 font-medium">STATUS</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm">
                          {upcomingAppointments.slice(0, 5).map((booking, i) => (
                            <tr key={`${booking.id}-${new Date(booking.createdAt).getTime()}-${i}`} className="border-b last:border-0">
                              <td className="py-4">
                                <div className="font-medium text-gray-900">{booking.customerName}</div>
                                <div className="text-gray-500">{booking.serviceName}</div>
                              </td>
                              <td className="py-4 text-gray-600">
                                {booking.date} at {booking.time}
                              </td>
                              <td className="py-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                                  booking.status === 'confirmed'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-yellow-100 text-yellow-700'
                                }`}>
                                  <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                                  {booking.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                                </span>
                              </td>
                            </tr>
                          ))}
                          {upcomingAppointments.length === 0 && (
                            <tr>
                              <td colSpan={3} className="py-8 text-center text-gray-500">
                                No upcoming appointments
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activeTab === 'payments' && (
                    <div>
                      {/* Success Toast */}
                      {showSuccess && (
                        <div className="mb-4">
                          <div className="bg-white border border-green-200 text-green-900 rounded-lg px-4 py-3">
                            Withdrawal successful — funds sent to your payout method (demo)
                          </div>
                        </div>
                      )}

                      {/* Summary Cards */}
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-5">
                          <div className="text-sm text-gray-600 mb-1">Total Balance</div>
                          <div className="text-2xl font-bold text-gray-900 mb-1">{formatKES(paymentTotals.totalBalance)}</div>
                          <div className="text-xs text-gray-500">Available + In Escrow</div>
                        </div>
                        <div className="rounded-2xl border border-cyan-100 bg-white p-5">
                          <div className="text-sm text-gray-600 mb-1">In Escrow</div>
                          <div className="text-2xl font-bold text-gray-900 mb-1">{formatKES(paymentTotals.held)}</div>
                          <div className="text-xs text-gray-500">Releases after completion</div>
                        </div>
                        <div className="rounded-2xl border border-green-100 bg-white p-5">
                          <div className="flex items-center justify-between mb-1">
                            <div className="text-sm text-gray-600">Available to Withdraw</div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">Released</span>
                          </div>
                          <div className="text-2xl font-bold text-gray-900 mb-3">{formatKES(paymentTotals.available)}</div>
                          <button 
                            onClick={handleWithdraw}
                            disabled={paymentTotals.available <= 0 || isWithdrawing}
                            className={`w-full py-2.5 rounded-lg font-semibold transition-colors ${paymentTotals.available > 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                          >
                            {isWithdrawing ? 'Processing…' : 'Withdraw'}
                          </button>
                        </div>
                      </div>

                      {/* Filters */}
                      <div className="flex items-center gap-2 mb-4">
                        {(['All','Held','Released','Refunded'] as const).map(s => (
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
                        <div className="hidden md:grid grid-cols-12 px-4 py-2.5 text-xs font-semibold text-gray-500 border-b">
                          <div className="col-span-4">Customer</div>
                          <div className="col-span-3">Category</div>
                          <div className="col-span-2">Date</div>
                          <div className="col-span-1 text-right">Amount</div>
                          <div className="col-span-2 text-right">Status</div>
                        </div>
                        <div>
                          {filteredTxs.map((t) => (
                            <div key={t.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-0 px-4 py-3 border-b last:border-b-0 items-center">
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
                            <div className="px-4 py-8 text-center text-gray-600">No transactions to display</div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'reports' && (
                    <div className="space-y-6">
                      {/* Performance Overview */}
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Performance Overview</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 rounded-xl p-5">
                            <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
                            <div className="text-2xl font-bold text-gray-900">{formatKES(stats.totalEarnings)}</div>
                            <div className="text-xs text-green-600 mt-2">+12.5% from last month</div>
                          </div>
                          <div className="bg-white border border-gray-200 rounded-xl p-5">
                            <div className="text-sm text-gray-600 mb-1">Completed Jobs</div>
                            <div className="text-2xl font-bold text-gray-900">{stats.completedBookings}</div>
                            <div className="text-xs text-green-600 mt-2">+8.3% from last month</div>
                          </div>
                          <div className="bg-white border border-gray-200 rounded-xl p-5">
                            <div className="text-sm text-gray-600 mb-1">Active Clients</div>
                            <div className="text-2xl font-bold text-gray-900">{bookings.length}</div>
                            <div className="text-xs text-green-600 mt-2">+15.2% from last month</div>
                          </div>
                          <div className="bg-white border border-gray-200 rounded-xl p-5">
                            <div className="text-sm text-gray-600 mb-1">Avg. Job Value</div>
                            <div className="text-2xl font-bold text-gray-900">{formatKES(stats.totalEarnings / Math.max(stats.completedBookings, 1))}</div>
                            <div className="text-xs text-green-600 mt-2">+5.7% from last month</div>
                          </div>
                        </div>
                      </div>

                      {/* Revenue by Category */}
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue by Service Category</h3>
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                          <div className="grid grid-cols-12 px-4 py-2.5 text-xs font-semibold text-gray-500 border-b">
                            <div className="col-span-5">Category</div>
                            <div className="col-span-2">Jobs</div>
                            <div className="col-span-3 text-right">Revenue</div>
                            <div className="col-span-2 text-right">% of Total</div>
                          </div>
                          <div className="divide-y divide-gray-100">
                            {[
                              { category: 'Home Cleaning', jobs: 12, revenue: 48000, color: 'bg-blue-500' },
                              { category: 'Plumbing', jobs: 8, revenue: 36000, color: 'bg-cyan-500' },
                              { category: 'Electrical', jobs: 6, revenue: 28000, color: 'bg-indigo-500' },
                              { category: 'Landscaping', jobs: 5, revenue: 22000, color: 'bg-green-500' },
                              { category: 'Other Services', jobs: 4, revenue: 16000, color: 'bg-gray-400' },
                            ].map((item, i) => {
                              const total = 150000;
                              const percentage = ((item.revenue / total) * 100).toFixed(1);
                              return (
                                <div key={i} className="grid grid-cols-12 px-4 py-3 items-center">
                                  <div className="col-span-5 flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                                    <span className="font-medium text-gray-900">{item.category}</span>
                                  </div>
                                  <div className="col-span-2 text-gray-700">{item.jobs}</div>
                                  <div className="col-span-3 text-right font-semibold text-gray-900">{formatKES(item.revenue)}</div>
                                  <div className="col-span-2 text-right text-gray-600">{percentage}%</div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Monthly Trend */}
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue Trend (Last 6 Months)</h3>
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                          <div className="flex items-end justify-between h-64 gap-4">
                            {[
                              { month: 'May', value: 85000 },
                              { month: 'Jun', value: 92000 },
                              { month: 'Jul', value: 105000 },
                              { month: 'Aug', value: 118000 },
                              { month: 'Sep', value: 132000 },
                              { month: 'Oct', value: 150000 },
                            ].map((data, i) => {
                              const maxValue = 150000;
                              const height = (data.value / maxValue) * 100;
                              return (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                  <div className="text-xs font-semibold text-gray-900">{formatKES(data.value / 1000)}K</div>
                                  <div className="w-full flex flex-col justify-end h-48">
                                    <div 
                                      className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-cyan-500 relative group cursor-pointer hover:opacity-90 transition-opacity"
                                      style={{ height: `${height}%` }}
                                      title={`${data.month}: ${formatKES(data.value)}`}
                                    >
                                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                                        {formatKES(data.value)}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-xs font-medium text-gray-600">{data.month}</div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Top Clients */}
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Top Clients</h3>
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                          <div className="grid grid-cols-12 px-4 py-2.5 text-xs font-semibold text-gray-500 border-b">
                            <div className="col-span-5">Client Name</div>
                            <div className="col-span-3">Total Jobs</div>
                            <div className="col-span-4 text-right">Total Spent</div>
                          </div>
                          <div className="divide-y divide-gray-100">
                            {[
                              { name: 'Sarah Johnson', jobs: 8, spent: 32000 },
                              { name: 'Michael Chen', jobs: 6, spent: 28500 },
                              { name: 'Emma Williams', jobs: 5, spent: 24000 },
                              { name: 'David Brown', jobs: 5, spent: 22000 },
                              { name: 'Lisa Anderson', jobs: 4, spent: 18500 },
                            ].map((client, i) => (
                              <div key={i} className="grid grid-cols-12 px-4 py-3 items-center">
                                <div className="col-span-5">
                                  <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-sm font-semibold">
                                      {client.name.charAt(0)}
                                    </div>
                                    <span className="font-medium text-gray-900">{client.name}</span>
                                  </div>
                                </div>
                                <div className="col-span-3 text-gray-700">{client.jobs} jobs</div>
                                <div className="col-span-4 text-right font-semibold text-gray-900">{formatKES(client.spent)}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'clients' && (
                    <div className="space-y-6">
                      {/* Client Stats */}
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 rounded-xl p-5">
                          <div className="text-sm text-gray-600 mb-1">Total Clients</div>
                          <div className="text-2xl font-bold text-gray-900">{bookings.length}</div>
                          <div className="text-xs text-gray-500 mt-2">Active customers</div>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-xl p-5">
                          <div className="text-sm text-gray-600 mb-1">New This Month</div>
                          <div className="text-2xl font-bold text-gray-900">8</div>
                          <div className="text-xs text-green-600 mt-2">+33% from last month</div>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-xl p-5">
                          <div className="text-sm text-gray-600 mb-1">Repeat Clients</div>
                          <div className="text-2xl font-bold text-gray-900">12</div>
                          <div className="text-xs text-gray-500 mt-2">60% of total</div>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-xl p-5">
                          <div className="text-sm text-gray-600 mb-1">Avg. Lifetime Value</div>
                          <div className="text-2xl font-bold text-gray-900">{formatKES(18500)}</div>
                          <div className="text-xs text-green-600 mt-2">+12% this quarter</div>
                        </div>
                      </div>

                      {/* Search and Filter */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 relative">
                          <input
                            type="text"
                            placeholder="Search clients by name or email..."
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                        </div>
                        <button className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                          </svg>
                          Filter
                        </button>
                      </div>

                      {/* Clients Table */}
                      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Client</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Total Jobs</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Total Spent</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Last Booking</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {[
                                { name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+254 712 345 678', jobs: 8, spent: 32000, lastBooking: '2 days ago', status: 'Active' },
                                { name: 'Michael Chen', email: 'michael.c@email.com', phone: '+254 723 456 789', jobs: 6, spent: 28500, lastBooking: '5 days ago', status: 'Active' },
                                { name: 'Emma Williams', email: 'emma.w@email.com', phone: '+254 734 567 890', jobs: 5, spent: 24000, lastBooking: '1 week ago', status: 'Active' },
                                { name: 'David Brown', email: 'david.b@email.com', phone: '+254 745 678 901', jobs: 5, spent: 22000, lastBooking: '2 weeks ago', status: 'Active' },
                                { name: 'Lisa Anderson', email: 'lisa.a@email.com', phone: '+254 756 789 012', jobs: 4, spent: 18500, lastBooking: '3 weeks ago', status: 'Active' },
                                { name: 'James Wilson', email: 'james.w@email.com', phone: '+254 767 890 123', jobs: 3, spent: 15000, lastBooking: '1 month ago', status: 'Inactive' },
                                { name: 'Sophie Taylor', email: 'sophie.t@email.com', phone: '+254 778 901 234', jobs: 3, spent: 14500, lastBooking: '1 week ago', status: 'Active' },
                                { name: 'Robert Martinez', email: 'robert.m@email.com', phone: '+254 789 012 345', jobs: 2, spent: 10000, lastBooking: '3 days ago', status: 'Active' },
                              ].map((client, i) => (
                                <tr key={i} className="hover:bg-gray-50 transition-colors">
                                  <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                                        {client.name.charAt(0)}
                                      </div>
                                      <div>
                                        <div className="font-medium text-gray-900">{client.name}</div>
                                        <div className="text-xs text-gray-500">Customer ID: #{(1000 + i).toString()}</div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-6 py-4">
                                    <div className="text-sm text-gray-900">{client.email}</div>
                                    <div className="text-xs text-gray-500">{client.phone}</div>
                                  </td>
                                  <td className="px-6 py-4">
                                    <span className="text-sm font-medium text-gray-900">{client.jobs}</span>
                                    <span className="text-xs text-gray-500 ml-1">bookings</span>
                                  </td>
                                  <td className="px-6 py-4">
                                    <span className="text-sm font-semibold text-gray-900">{formatKES(client.spent)}</span>
                                  </td>
                                  <td className="px-6 py-4">
                                    <span className="text-sm text-gray-600">{client.lastBooking}</span>
                                  </td>
                                  <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                                      client.status === 'Active' 
                                        ? 'bg-green-100 text-green-700' 
                                        : 'bg-gray-100 text-gray-600'
                                    }`}>
                                      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5"></span>
                                      {client.status}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                      <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title="View Details">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                      </button>
                                      <button className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors" title="Message Client">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                        </svg>
                                      </button>
                                      <button className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors" title="More Options">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                        </svg>
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Section - Chart and Quick Links */}
            <div className="space-y-6">
              {/* Monthly Earnings Chart */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Monthly Earnings</h3>
                <p className="text-sm text-gray-500 mb-6">Revenue overview for the last 30 days</p>
                
                {/* Simple Bar Chart */}
                <div className="flex items-end justify-between h-48 gap-2">
                  {[60, 75, 90, 50, 85, 100, 70, 95, 55, 80, 90].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col justify-end">
                      <div 
                        className={`w-full rounded-t ${i % 2 === 0 ? 'bg-slate-600' : 'bg-slate-400'}`}
                        style={{ height: `${height}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-center gap-2 bg-slate-700 text-white py-3 rounded-lg hover:bg-slate-800 transition-colors font-medium">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Schedule New Appointment
                  </button>
                  
                  <button className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition-colors font-medium">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Generate Report
                  </button>
                  
                  <button className="w-full flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    View All Transactions
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue by Category - Full Width */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Revenue by Category</h2>
            <div className="space-y-4">
              {Object.entries(revenueByCategory).map(([category, amount]) => {
                const percentage = (amount / stats.totalEarnings) * 100;
                return (
                  <div key={category}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{category}</span>
                      <span className="text-sm font-bold text-gray-900">{formatKES(amount)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
              {Object.keys(revenueByCategory).length === 0 && (
                <p className="text-gray-500 text-center py-8">No revenue data yet</p>
              )}
            </div>
          </div>

          {/* Demo Info Banner */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <span className="text-3xl">💡</span>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Interactive Demo</h3>
                <p className="text-gray-700 mb-3">
                  Book a service from the homepage and watch it appear here in real-time! Payments are held in escrow until you release them.
                </p>
                <Link 
                  href="/"
                  className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Go to Homepage →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

