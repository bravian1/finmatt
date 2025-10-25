import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-lg shadow-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 relative group-hover:scale-105 transition-transform">
                <Image src="/logo.png" alt="FinMatt Logo" width={36} height={36} className="object-contain" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">FinMatt</span>
            </Link>
            <div className="hidden md:flex items-center gap-1">
              <Link href="/" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all font-medium">Home</Link>
              <Link href="/browse" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all font-medium">Browse Services</Link>
              <Link href="/about" className="px-4 py-2 text-gray-900 bg-white/60 rounded-lg transition-all font-medium">About</Link>
              <Link href="/dashboard" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all font-medium">Business Dashboard</Link>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/" className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium hover:bg-white/60 rounded-lg transition-all">Log In</Link>
              <Link href="/" className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2 rounded-lg hover:shadow-lg hover:shadow-cyan-400/40 transition-all font-medium">Sign Up</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16"></div>

      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900">
        <div className="absolute -top-24 -right-32 w-[520px] h-[520px] bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-[420px] h-[420px] bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-[1.15] md:leading-[1.1] tracking-tight">About FinMatt</h1>
          <p className="text-lg md:text-xl text-slate-100 max-w-3xl">
            Secure Escrow Platform with Integrated Scheduling & Bookkeeping for Service Businesses
          </p>
        </div>
      </header>

      <main>
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10 items-start">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">A Day in the Life — Why FinMatt</h2>
              <div className="rounded-2xl border border-gray-200 p-6 bg-gradient-to-br from-slate-50 to-white">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Let me paint you a picture of a typical day for Sarah, a salon owner in Kisumu. She&apos;s already lost two clients this morning because her booking diary showed double bookings. Her most experienced stylist is running late with a current client, making the next customer angry in the waiting area. Meanwhile, she&apos;s trying to sort through a pile of hastily written receipts to figure out last month&apos;s earnings for her tax filing.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  This is the reality for thousands of service businesses: a chaotic mix of scheduling nightmares, payment headaches, and bookkeeping confusion. Time that could be spent growing their business is wasted juggling paper calendars, manually tracking appointments, and sorting through scattered financial records.
                </p>
              </div>

              <div className="mt-10">
                <h3 className="text-xl font-bold text-gray-900 mb-3">How FinMatt Transforms This</h3>
                <div className="rounded-2xl border border-gray-200 p-6 bg-white">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    When a client books through our platform, the service is automatically scheduled with real-time availability checks — no more double bookings. The system sends automated reminders to both clients and service providers, drastically reducing no-shows and late arrivals. Service providers can see their entire day at a glance and manage their time effectively.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Every scheduled service automatically creates a financial record. When payment is made into escrow, it&apos;s instantly logged. When the service is completed and payment released, it&apos;s categorized and recorded. At any moment, a business owner can pull up:
                  </p>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>Daily, weekly, or monthly earnings</li>
                    <li>Service-specific performance metrics</li>
                    <li>Tax-ready financial statements</li>
                    <li>Employee performance records</li>
                    <li>Popular service times and peak periods</li>
                  </ul>
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
                <h4 className="font-semibold text-blue-900 mb-2">Customer Value Proposition</h4>
                <div className="space-y-4 text-sm">
                  <div>
                    <div className="font-semibold text-gray-900">Protected Payments</div>
                    <ul className="list-disc pl-5 text-gray-700 mt-1 space-y-1">
                      <li>Your money is safely held in escrow until you&apos;re satisfied</li>
                      <li>Never worry about paying for incomplete or unsatisfactory work</li>
                      <li>Easy dispute resolution if something goes wrong</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Complete Transparency</div>
                    <ul className="list-disc pl-5 text-gray-700 mt-1 space-y-1">
                      <li>Real-time scheduling with clear service timelines</li>
                      <li>Track every step of your service delivery</li>
                      <li>Know exactly when and why your payment will be released</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Hassle-Free Experience</div>
                    <ul className="list-disc pl-5 text-gray-700 mt-1 space-y-1">
                      <li>Book and pay in one simple flow</li>
                      <li>All your service history and receipts in one place</li>
                      <li>No awkward payment conversations or chase-ups needed</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 p-6 bg-white">
                <h4 className="font-semibold text-gray-900 mb-2">Pain Points</h4>
                <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                  <li>Payment security concerns and disputes</li>
                  <li>Lack of trust causing delays and conflicts</li>
                  <li>Manual tracking and reconciliation waste time</li>
                  <li>Existing solutions don&apos;t protect both parties during delivery</li>
                  <li>Poor record-keeping leads to tax issues</li>
                  <li>Trust gaps between owners and their employees</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="py-14 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
            <div className="rounded-2xl border border-gray-200 p-6 bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Solution — Why We&apos;re Different</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Secure Escrow Core: payments held safely until service completion</li>
                <li>Smart Payment Release: milestone-based automated or manual triggers</li>
                <li>Integrated Scheduling: aligns service timeline and payment releases</li>
                <li>Automated Bookkeeping: categorized and recorded transactions, always</li>
                <li>Dispute Resolution: built-in with clear evidence tracking</li>
                <li>Tax-Ready Records: financial reports and documents ready for banks</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6 bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Impact & Long-Term Viability</h3>
              <p className="text-gray-700 leading-relaxed">
                FinMatt addresses the trust gap in service-based businesses while solving their financial management challenges. By combining secure payments with automated bookkeeping, we&apos;re not just protecting transactions — we&apos;re giving service providers a complete financial management solution.
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-6">
              <div className="rounded-2xl border border-gray-200 p-6 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Future Development</h3>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Connection with suppliers to make restocking easy</li>
                  <li>AI-powered dispute prevention and resolution</li>
                  <li>Enhanced financial analytics and forecasting</li>
                  <li>Integration with major service marketplace platforms</li>
                  <li>Industry-specific escrow templates</li>
                  <li>Expansion into new service verticals</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-gray-200 p-6 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-3">FAQs — Questions We Get</h3>
                <div className="space-y-4">
                  <div>
                    <div className="font-semibold text-gray-900">1. How does your platform stand out from competitors?</div>
                    <p className="text-gray-700 text-sm mt-1">FinMatt focuses on recurring service transactions with integrated escrow protection and automated bookkeeping for instant financial visibility and tax compliance.</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">2. How will you generate revenue?</div>
                    <p className="text-gray-700 text-sm mt-1">Escrow fees per transaction, premium bookkeeping features, API access for partners, and enterprise offerings for larger providers.</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">3. What&apos;s your target market, and how will you acquire users?</div>
                    <p className="text-gray-700 text-sm mt-1">Service providers with recurring client relationships (KSh 65k–1.3M per job). Go-to-market via professional associations, accounting firms, and service marketplaces.</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">4. How will you ensure the security of the escrow funds?</div>
                    <p className="text-gray-700 text-sm mt-1">Partner banks for fund holding, multi-signature release, third-party audits, insurance coverage, and regulatory compliance.</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">5. What happens in a dispute?</div>
                    <p className="text-gray-700 text-sm mt-1">Automated evidence collection, structured negotiation, optional mediation, full documentation trail, and insurance coverage for qualified disputes.</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">6. How will you scale this platform?</div>
                    <p className="text-gray-700 text-sm mt-1">API-first architecture, regional banking partnerships, automated compliance, and a mobile app for providers.</p>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">7. How will the bookkeeping integration work?</div>
                    <p className="text-gray-700 text-sm mt-1">Automatic categorization, real-time statements, accounting integrations, tax-ready reports, expense tracking across escrow releases, and full audit trails.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-gray-200 p-6 bg-white">
                <h4 className="font-semibold text-gray-900 mb-2">Revenue Model</h4>
                <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                  <li>Escrow fees (small percentage per protected transaction)</li>
                  <li>Premium bookkeeping features</li>
                  <li>API access for integrations</li>
                  <li>Enterprise solutions</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-gray-200 p-6 bg-white">
                <h4 className="font-semibold text-gray-900 mb-2">Get Started</h4>
                <p className="text-gray-700 text-sm">Ready to simplify operations and protect every transaction?</p>
                <div className="mt-4 flex items-center gap-3">
                  <Link href="/browse" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">Book a Service</Link>
                  <Link href="/dashboard" className="bg-white text-blue-700 px-5 py-2 rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors font-medium">View Dashboard</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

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
              <p className="text-sm">Secure Escrow Platform with Integrated Scheduling & Bookkeeping</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Press</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">For Businesses</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">List Your Business</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Resources</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Trust & Safety</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-10 pt-8 text-center text-sm">© 2024 FinMatt. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}


