'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { services, addBooking, type Booking } from "@/lib/dummy-data";
import { formatKES } from "@/lib/currency";

export default function ServicePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const service = services.find(s => s.id === resolvedParams.id);
  
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [showConfirmation, setShowConfirmation] = useState(false);

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
  ];

  if (!service) {
    return <div>Service not found</div>;
  }

  const handleBooking = () => {
    if (!customerName || !selectedDate || !selectedTime) {
      alert("Please fill in all fields");
      return;
    }

    const newBooking: Booking = {
      id: `b${Date.now()}`,
      serviceId: service.id,
      serviceName: service.name,
      provider: service.provider,
      customerName,
      date: selectedDate,
      time: selectedTime,
      amount: service.price,
      status: 'confirmed',
      paymentStatus: 'held',
      createdAt: new Date()
    };

    addBooking(newBooking);
    setShowConfirmation(true);

    // Store in localStorage for persistence across pages
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('bookings');
      const bookings = stored ? JSON.parse(stored) : [];
      bookings.push(newBooking);
      localStorage.setItem('bookings', JSON.stringify(bookings));
    }
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-2xl w-full mx-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">✓</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
            <p className="text-lg text-gray-600 mb-8">
              Your payment of <span className="font-bold text-green-600">{formatKES(service.price)}</span> is safely held in escrow
            </p>
            
            <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-gray-900 mb-4">Booking Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-medium">{service.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Provider:</span>
                  <span className="font-medium">{service.provider}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{service.duration} minutes</span>
                </div>
                <div className="border-t pt-3 mt-3 flex justify-between">
                  <span className="text-gray-900 font-semibold">Amount (In Escrow):</span>
                  <span className="text-green-600 font-bold text-lg">${service.price}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">🔒 Your payment is protected:</span> Funds will only be released to the service provider after you confirm service completion.
              </p>
            </div>

            <div className="flex gap-4">
              <Link 
                href="/browse"
                className="flex-1 bg-gray-100 text-gray-900 py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors font-semibold"
              >
                Browse More Services
              </Link>
              <Link 
                href="/dashboard"
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                View Business Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-lg shadow-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 relative group-hover:scale-105 transition-transform">
                <Image
                  src="/logo.png"
                  alt="FinMatt Logo"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">FinMatt</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/browse" className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium hover:bg-white/60 rounded-lg transition-all">
                ← Back to Browse
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Spacer for fixed navbar */}
      <div className="h-16"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Service Details */}
          <div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12 flex items-center justify-center mb-6">
              <span className="text-8xl">{service.image}</span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-3">{service.name}</h1>
            <p className="text-xl text-gray-600 mb-6">{service.provider}</p>

            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-xl">★</span>
                <span className="font-semibold text-gray-900">{service.rating}</span>
                <span className="text-gray-500">({service.reviews} reviews)</span>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                {service.category}
              </span>
            </div>

            <div className="bg-white rounded-xl border p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Price</span>
                <span className="text-3xl font-bold text-gray-900">{formatKES(service.price)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Duration</span>
                <span className="font-semibold text-gray-900">{service.duration} minutes</span>
              </div>
            </div>

            <div className="bg-white rounded-xl border p-6">
              <h3 className="font-bold text-gray-900 mb-3">About this service</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          </div>

          {/* Booking Form */}
          <div>
            <div className="bg-white rounded-xl border shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Book This Service</h2>

              <div className="space-y-6">
                {/* Customer Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                  />
                </div>

                {/* Date Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Date
                  </label>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                  >
                    <option value="">Choose a date</option>
                    {service.availability.map((date) => (
                      <option key={date} value={date}>{date}</option>
                    ))}
                  </select>
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Time
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                  >
                    <option value="">Choose a time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>

                {/* Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Booking Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service Price</span>
                      <span className="font-medium">{formatKES(service.price)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Escrow Protection</span>
                      <span className="font-medium text-green-600">FREE</span>
                    </div>
                    <div className="border-t pt-2 mt-2 flex justify-between">
                      <span className="font-semibold text-gray-900">Total</span>
                      <span className="font-bold text-lg">{formatKES(service.price)}</span>
                    </div>
                  </div>
                </div>

                {/* Escrow Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    <span className="font-semibold">🔒 Payment Protection:</span> Your payment will be held securely in escrow and only released to the provider after service completion.
                  </p>
                </div>

                {/* Book Button */}
                <button
                  onClick={handleBooking}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-bold text-lg shadow-lg hover:shadow-xl"
                >
                  Confirm Booking & Pay into Escrow
                </button>

                <p className="text-xs text-gray-500 text-center">
                  By booking, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

