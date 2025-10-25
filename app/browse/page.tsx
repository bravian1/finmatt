'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { services, type Service } from "@/lib/dummy-data";
import { formatKES } from "@/lib/currency";

export default function BrowsePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [allServices, setAllServices] = useState<Service[]>(services);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("popular");
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [minRating, setMinRating] = useState<number>(0);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  
  useEffect(() => {
    // Load custom services from localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('browseServices');
      if (stored) {
        const customServices = JSON.parse(stored);
        setAllServices([...services, ...customServices]);
      }
    }
  }, []);
  
  const categories = ["All", "Beauty & Wellness", "Home Services", "Home Contractors", "Event Planning", "Tutors & Lessons", "Events"];
  
  const filteredServices = (allServices
    .filter(s => selectedCategory === "All" || s.category === selectedCategory)
    .filter(s => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.provider.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    })
    .filter(s => s.price >= minPrice && s.price <= maxPrice)
    .filter(s => s.rating >= minRating)
  ).sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating-desc") return b.rating - a.rating;
    return b.reviews - a.reviews; // popular by reviews
  });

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
            <div className="hidden md:flex items-center gap-1">
              <Link href="/" className="px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all font-medium">
                Home
              </Link>
              <Link href="/browse" className="px-4 py-2 bg-white/80 text-gray-900 rounded-lg font-semibold shadow-sm">
                Browse Services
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

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Browse Services</h1>
          <p className="text-xl text-blue-100">Find trusted professionals for any service you need</p>
        </div>
      </div>

      {/* Search + Sort Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-3 md:gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for services, providers, or locations"
                className="w-full px-4 py-3 pr-28 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 right-2 flex items-center">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium">Search</button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setShowFilters(v => !v)} className="md:hidden inline-flex items-center gap-2 px-3 py-2 rounded-lg border bg-white hover:bg-gray-50">
                <span>Filters</span>
              </button>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="popular">Sort: Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Rating: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Filters + Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:col-span-3 ${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
              <div className="space-y-6">
                {/* Categories */}
                <div>
                  <div className="font-medium text-gray-900 mb-3">Category</div>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                          selectedCategory === category
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <div className="font-medium text-gray-900 mb-3">Price</div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(Number(e.target.value))}
                      className="w-28 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Min"
                    />
                    <span className="text-gray-500">—</span>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-28 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Max"
                    />
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <div className="font-medium text-gray-900 mb-3">Minimum Rating</div>
                  <div className="grid grid-cols-2 gap-2">
                    {[0, 4.0, 4.5, 4.8].map(r => (
                      <button
                        key={r}
                        onClick={() => setMinRating(r)}
                        className={`px-3 py-2 rounded-lg text-sm border ${minRating === r ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
                      >
                        {r === 0 ? 'Any' : `${r}+`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Results */}
          <main className="lg:col-span-9">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                Showing <span className="font-semibold">{filteredServices.length}</span> services
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <Link 
                  key={service.id} 
                  href={`/service/${service.id}`}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 flex items-center justify-center">
                    <span className="text-6xl">{service.image}</span>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{service.name}</h3>
                        <p className="text-sm text-gray-600">{service.provider}</p>
                      </div>
                      <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{formatKES(service.price)}</div>
                        <div className="text-xs text-gray-500">{service.duration} min</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{service.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-yellow-500">★</span>
                        <span className="font-semibold text-gray-900">{service.rating}</span>
                        <span className="text-gray-500 text-sm">({service.reviews})</span>
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                        {service.category}
                      </span>
                    </div>
                    
                    <button className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                      Book Now
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

