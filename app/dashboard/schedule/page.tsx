'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { getBookings, type Booking } from "@/lib/dummy-data";

export default function SchedulePage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('month');

  useEffect(() => {
    // Load bookings
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('bookings');
      if (stored) {
        const storedBookings = JSON.parse(stored);
        setBookings([...getBookings(), ...storedBookings]);
      } else {
        setBookings(getBookings());
      }
    }

    // Refresh every 2 seconds
    const interval = setInterval(() => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('bookings');
        if (stored) {
          const storedBookings = JSON.parse(stored);
          setBookings([...getBookings(), ...storedBookings]);
        }
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const shortDayNames = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = (firstDay.getDay() + 6) % 7; // Adjust so Monday = 0

    const days = [];
    
    // Add previous month's days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        day: prevMonthLastDay - i,
        isCurrentMonth: false,
        date: new Date(year, month - 1, prevMonthLastDay - i)
      });
    }

    // Add current month's days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        isCurrentMonth: true,
        date: new Date(year, month, i)
      });
    }

    // Add next month's days to complete the grid
    const remainingDays = 42 - days.length; // 6 rows * 7 days
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        day: i,
        isCurrentMonth: false,
        date: new Date(year, month + 1, i)
      });
    }

    return days;
  };

  const getBookingsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return bookings.filter(b => b.date === dateStr);
  };

  const upcomingBookings = bookings
    .filter(b => {
      const bookingDate = new Date(b.date);
      return bookingDate >= new Date() && (b.status === 'confirmed' || b.status === 'pending');
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'confirmed': return 'bg-green-100 border-green-300 text-green-800';
      case 'pending': return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'cancelled': return 'bg-red-100 border-red-300 text-red-800';
      case 'completed': return 'bg-blue-100 border-blue-300 text-blue-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      month: monthNames[date.getMonth()].slice(0, 3).toUpperCase(),
      day: date.getDate()
    };
  };

  const days = getDaysInMonth(currentDate);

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
            className="flex items-center gap-3 px-3 py-2.5 mb-1 text-gray-600 hover:bg-gray-50 rounded-lg font-medium"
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
            className="flex items-center gap-3 px-3 py-2.5 mb-1 bg-gray-100 text-gray-900 rounded-lg font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Schedule
          </Link>

          <button className="flex items-center gap-3 px-3 py-2.5 mb-1 w-full text-left text-gray-600 hover:bg-gray-50 rounded-lg font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            Payments
          </button>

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
        <header className="bg-white border-b border-gray-200">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
              <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                Add Availability
              </button>
            </div>
            <p className="text-gray-600">Manage your booking schedule and set availability.</p>
          </div>
        </header>

        <div className="p-8">
          <div className="grid grid-cols-3 gap-8">
            {/* Calendar Main Section */}
            <div className="col-span-2">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                {/* Calendar Controls */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <button onClick={previousMonth} className="p-2 hover:bg-gray-100 rounded-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                    <button onClick={goToToday} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">
                      Today
                    </button>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h2>

                  <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                    <button 
                      onClick={() => setViewMode('day')}
                      className={`px-4 py-1.5 text-sm font-medium rounded ${viewMode === 'day' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'}`}
                    >
                      Day
                    </button>
                    <button 
                      onClick={() => setViewMode('week')}
                      className={`px-4 py-1.5 text-sm font-medium rounded ${viewMode === 'week' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'}`}
                    >
                      Week
                    </button>
                    <button 
                      onClick={() => setViewMode('month')}
                      className={`px-4 py-1.5 text-sm font-medium rounded ${viewMode === 'month' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'}`}
                    >
                      Month
                    </button>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  {/* Day Headers */}
                  <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
                    {dayNames.map(day => (
                      <div key={day} className="px-2 py-3 text-center text-sm font-medium text-gray-600">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Calendar Days */}
                  <div className="grid grid-cols-7">
                    {days.map((dayInfo, index) => {
                      const dayBookings = getBookingsForDate(dayInfo.date);
                      const isTodayDate = isToday(dayInfo.date);

                      return (
                        <div 
                          key={index}
                          className={`min-h-[120px] border-r border-b border-gray-200 p-2 ${
                            !dayInfo.isCurrentMonth ? 'bg-gray-50' : 'bg-white'
                          } ${index % 7 === 6 ? 'border-r-0' : ''}`}
                        >
                          <div className={`text-sm font-medium mb-1 ${
                            isTodayDate 
                              ? 'bg-blue-600 text-white w-7 h-7 rounded-full flex items-center justify-center' 
                              : dayInfo.isCurrentMonth ? 'text-gray-900' : 'text-gray-400'
                          }`}>
                            {dayInfo.day}
                          </div>

                          <div className="space-y-1">
                            {dayBookings.slice(0, 2).map(booking => (
                              <div 
                                key={booking.id}
                                className={`text-xs p-1.5 rounded border ${getStatusColor(booking.status)}`}
                              >
                                <div className="font-semibold">{getStatusLabel(booking.status)}</div>
                                <div className="truncate">{booking.customerName}</div>
                                <div className="text-[10px]">{booking.time}</div>
                              </div>
                            ))}
                            {dayBookings.length > 2 && (
                              <div className="text-xs text-gray-500 text-center">
                                +{dayBookings.length - 2} more
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Mini Calendar */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h3>
                  <div className="flex gap-1">
                    <button onClick={previousMonth} className="p-1 hover:bg-gray-100 rounded">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button onClick={nextMonth} className="p-1 hover:bg-gray-100 rounded">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  {shortDayNames.map(day => (
                    <div key={day} className="text-gray-500 font-medium py-1">
                      {day}
                    </div>
                  ))}
                  
                  {days.map((dayInfo, index) => {
                    const isTodayDate = isToday(dayInfo.date);
                    const hasBookings = getBookingsForDate(dayInfo.date).length > 0;
                    
                    return (
                      <div 
                        key={index}
                        className={`py-1.5 rounded ${
                          isTodayDate 
                            ? 'bg-blue-600 text-white font-bold' 
                            : dayInfo.isCurrentMonth 
                              ? hasBookings ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-900'
                              : 'text-gray-400'
                        }`}
                      >
                        {dayInfo.day}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Upcoming Appointments */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-4">Upcoming Appointments</h3>
                
                <div className="space-y-4">
                  {upcomingBookings.map(booking => {
                    const dateInfo = formatDate(booking.date);
                    return (
                      <div key={booking.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="text-xs text-blue-600 font-semibold">{dateInfo.month}</div>
                          <div className="text-2xl font-bold text-blue-600">{dateInfo.day}</div>
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">{booking.customerName}</div>
                          <div className="text-sm text-gray-600">{booking.serviceName}</div>
                          <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {booking.time}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  
                  {upcomingBookings.length === 0 && (
                    <p className="text-gray-500 text-sm text-center py-8">
                      No upcoming appointments
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

