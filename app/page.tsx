import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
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
            <div className="hidden md:flex items-center gap-1">
              <Link href="/" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all font-medium">
                Home
              </Link>
              <Link href="/browse" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all font-medium">
                Browse Services
              </Link>
              <Link href="/about" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all font-medium">
                About
              </Link>
              <Link href="/dashboard" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all font-medium">
                Business Dashboard
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium hover:bg-white/60 rounded-lg transition-all">
                Log In
              </button>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2 rounded-lg hover:shadow-lg hover:shadow-cyan-400/40 transition-all font-medium">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Spacer for fixed navbar */}
      <div className="h-16"></div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900">
        <div className="absolute -top-24 -right-32 w-[520px] h-[520px] bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-[420px] h-[420px] bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 text-white px-3 py-1 rounded-full text-sm mb-4 ring-1 ring-white/20">
                <span>New</span>
                <span className="opacity-90">Escrow protection now live</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-[1.15] md:leading-[1.1] tracking-tight">
                Book trusted local services — with escrow protection.
              </h1>
              <p className="text-lg md:text-xl text-slate-100 mb-8 max-w-2xl">
                Discover, schedule, and pay verified professionals. We hold funds in escrow until you’re satisfied.
              </p>
              <div className="max-w-xl">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Try “plumber in Nairobi”"
                    className="w-full px-6 py-4 pr-32 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xl"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    Search
                  </button>
                </div>
                <div className="mt-4 flex items-center gap-4 text-sm text-slate-200/90">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3l7 4v5c0 4.418-3.582 8-8 8-4.418 0-8-3.582-8-8V7l9-4z" stroke="currentColor" strokeWidth="1.5"/></svg>
                    <span>Escrow protected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span>Verified providers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 7h8M8 12h8M8 17h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    <span>Smart scheduling</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="absolute -top-6 -left-6 w-28 h-28 bg-cyan-400/30 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-400/30 rounded-full blur-2xl"></div>
              <div className="relative mx-auto w-full max-w-md">
                <div className="rounded-2xl border border-white/10 bg-white/90 backdrop-blur p-5 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-white/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100" />
                    <div>
                      <div className="font-semibold text-gray-900">Oakwood Home Renovations</div>
                      <div className="text-xs text-gray-500">Home Contractors</div>
                    </div>
                  </div>
                  <div className="rounded-xl border border-gray-200 p-4 mb-4 bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm text-gray-600">Next available</div>
                      <div className="text-sm font-medium text-gray-900">Tue, 2:30 PM</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">Estimated</div>
                      <div className="text-sm font-semibold text-gray-900">KSh 18,500</div>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">Book now</button>
                </div>
                <div className="absolute -right-10 -bottom-10 rounded-xl border border-white/10 bg-white/90 backdrop-blur p-4 shadow-2xl w-40">
                  <div className="text-xs text-gray-500 mb-1">Payment</div>
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-gray-900">Escrow</div>
                    <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3l7 4v5c0 4.418-3.582 8-8 8-4.418 0-8-3.582-8-8V7l9-4z" stroke="currentColor" strokeWidth="1.5"/></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Chips */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 overflow-x-auto">
            {["All", "Home Services", "Beauty & Wellness", "Events", "Tutors & Lessons"].map((category) => (
              <Link
                key={category}
                href="/browse"
                className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
                  category === "All"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Professionals */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Professionals</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Luxe Salon & Spa */}
            <Link href="/service/1" className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-8 flex items-center justify-center h-48">
                <span className="text-6xl">💇‍♀️</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Luxe Salon & Spa</h3>
                <p className="text-sm text-gray-600 mb-3">Beauty & Wellness</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-sm">4.9</span>
                  <span className="text-gray-500 text-xs">(128)</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Book Now
                </button>
              </div>
            </Link>

            {/* Oakwood Home Renovations */}
            <Link href="/service/4" className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 flex items-center justify-center h-48">
                <span className="text-6xl">🏠</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Oakwood Home Renovations</h3>
                <p className="text-sm text-gray-600 mb-3">Home Contractors</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-sm">4.8</span>
                  <span className="text-gray-500 text-xs">(92)</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Book Now
                </button>
              </div>
            </Link>

            {/* Evergreen Events Co. */}
            <Link href="/service/5" className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-8 flex items-center justify-center h-48">
                <span className="text-6xl">🎉</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Evergreen Events Co.</h3>
                <p className="text-sm text-gray-600 mb-3">Event Planners</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-sm">5.0</span>
                  <span className="text-gray-500 text-xs">(210)</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Book Now
                </button>
              </div>
            </Link>

            {/* Bright Minds Tutoring */}
            <Link href="/service/6" className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-blue-50 to-sky-50 p-8 flex items-center justify-center h-48">
                <span className="text-6xl">📚</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Bright Minds Tutoring</h3>
                <p className="text-sm text-gray-600 mb-3">Tutors & Lessons</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-sm">4.8</span>
                  <span className="text-gray-500 text-xs">(76)</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Book Now
                </button>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Trusted By Logos */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-gray-200 rounded-2xl p-6 md:p-8">
            <p className="text-center text-gray-500 text-sm mb-6">Trusted by teams and entrepreneurs</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center opacity-80">
              <div className="flex justify-center">
                <Image src="/vercel.svg" alt="Vercel" width={100} height={24} />
              </div>
              <div className="flex justify-center">
                <Image src="/next.svg" alt="Next.js" width={100} height={24} />
              </div>
              <div className="flex justify-center">
                <Image src="/globe.svg" alt="Globe" width={100} height={24} />
              </div>
              <div className="flex justify-center">
                <Image src="/window.svg" alt="Window" width={100} height={24} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse All Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse All Services</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Sparkle Clean Homes */}
            <Link href="/service/3" className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 flex items-center justify-center h-48">
                <span className="text-6xl">🧹</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Sparkle Clean Homes</h3>
                <p className="text-sm text-gray-600 mb-3">Home Services</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-sm">4.7</span>
                  <span className="text-gray-500 text-xs">(154)</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Book Now
                </button>
              </div>
            </Link>

            {/* Tranquil Touch Spa */}
            <Link href="/service/2" className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 flex items-center justify-center h-48">
                <span className="text-6xl">💆</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Tranquil Touch Spa</h3>
                <p className="text-sm text-gray-600 mb-3">Beauty & Wellness</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-sm">4.8</span>
                  <span className="text-gray-500 text-xs">(250)</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Book Now
                </button>
              </div>
            </Link>

            {/* Dynamic DJ Services */}
            <Link href="/service/7" className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 flex items-center justify-center h-48">
                <span className="text-6xl">🎵</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Dynamic DJ Services</h3>
                <p className="text-sm text-gray-600 mb-3">Events</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-sm">5.0</span>
                  <span className="text-gray-500 text-xs">(88)</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Book Now
                </button>
              </div>
            </Link>

            {/* Melody Makers Music */}
            <Link href="/service/8" className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-8 flex items-center justify-center h-48">
                <span className="text-6xl">🎸</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1">Melody Makers Music</h3>
                <p className="text-sm text-gray-600 mb-3">Tutors & Lessons</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-sm">4.8</span>
                  <span className="text-gray-500 text-xs">(65)</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Book Now
                </button>
              </div>
            </Link>
          </div>
          
          <div className="text-center">
            <Link 
              href="/browse"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple, secure, and transparent from booking to payment
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100 transition-all duration-300 hover:border-blue-300 hover:-translate-y-1 hover:shadow-md">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Protected Payments</h3>
              <p className="text-gray-600 leading-relaxed">
                Your money is safely held in escrow until you&apos;re satisfied. Never worry about paying for incomplete work.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl border border-cyan-100 transition-all duration-300 hover:border-cyan-300 hover:-translate-y-1 hover:shadow-md">
              <div className="w-12 h-12 bg-cyan-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl">📅</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Scheduling</h3>
              <p className="text-gray-600 leading-relaxed">
                Book services with real-time availability. No more double bookings or scheduling conflicts.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-100 transition-all duration-300 hover:border-green-300 hover:-translate-y-1 hover:shadow-md">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Auto Bookkeeping</h3>
              <p className="text-gray-600 leading-relaxed">
                Every transaction automatically recorded and categorized. Tax-ready reports at your fingertips.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">KSh 2.5M+</div>
              <div className="text-blue-100">Secured in Escrow</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15K+</div>
              <div className="text-blue-100">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Service Providers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-100">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">What customers are saying</h2>
            <p className="text-gray-600">Real experiences from bookings made on One4All</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-gray-200 p-6 bg-white shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-200 to-blue-400" />
                <div>
                  <div className="font-semibold text-gray-900">Amara N.</div>
                  <div className="text-xs text-gray-500">Home renovation</div>
                </div>
              </div>
              <p className="text-gray-700">“The escrow made me feel safe. Work was completed on time and payout was smooth. Will definitely book again.”</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 bg-white shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-200 to-cyan-400" />
                <div>
                  <div className="font-semibold text-gray-900">David K.</div>
                  <div className="text-xs text-gray-500">Event planning</div>
                </div>
              </div>
              <p className="text-gray-700">“Booking was easy, messaging was clear, and the dashboard helped me track everything. Top-notch experience.”</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 bg-white shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-200 to-emerald-400" />
                <div>
                  <div className="font-semibold text-gray-900">Lina O.</div>
                  <div className="text-xs text-gray-500">Beauty & wellness</div>
                </div>
              </div>
              <p className="text-gray-700">“Loved the verified profiles and reviews. I felt confident choosing a provider and the results were great.”</p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            See It In Action
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Try our interactive demo. Book a service and watch it appear in the business dashboard in real-time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/browse"
              className="w-full sm:w-auto bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg shadow-lg"
            >
              Book a Service
            </Link>
            <Link 
              href="/dashboard"
              className="w-full sm:w-auto bg-blue-800 text-white px-8 py-4 rounded-lg hover:bg-blue-900 transition-colors font-semibold text-lg border-2 border-blue-400"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">1</span>
                </div>
                <span className="text-white font-bold text-lg">FinMatt</span>
              </div>
              <p className="text-sm">
                Secure Escrow Platform with Integrated Scheduling & Bookkeeping
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">For Businesses</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">List Your Business</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Trust & Safety</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-10 pt-8 text-center text-sm">
            © 2024 FinMatt. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
