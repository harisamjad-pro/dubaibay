"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLocale } from "@/hooks/useLocale";
import { t } from "@/lib/i18n";
// import { createClient } from "@/lib/supabase/client";
import ListingCard from "@/components/listings/ListingCard";
import type { Listing } from "@/types";
import { LuMapPin, LuSearch, LuShield, LuTrendingUp } from "react-icons/lu";

export default function HomePage() {
  const { locale } = useLocale();
  const tr = t(locale);
  const [search, setSearch] = useState("");
  const [featured, setFeatured] = useState<Listing[]>([]);
  // const supabase = createClient();

  // useEffect(() => {
  //   supabase
  //     .from("listings")
  //     .select("*")
  //     .eq("is_featured", true)
  //     .eq("status", "active")
  //     .limit(6)
  //     .order("created_at", { ascending: false })
  //     .then(({ data }: { data: Listing[] | null }) => { if (data) setFeatured(data); });
  // }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/listings?search=${encodeURIComponent(search)}`;
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920)" }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-dubai-dark/60 via-dubai-dark/40 to-dubai-dark" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold-400 text-sm font-medium tracking-widest uppercase mb-4">
              Dubai&apos;s Premier Property Platform
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {tr.hero.title}
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              {tr.hero.subtitle}
            </p>

            {/* Search */}
            <form onSubmit={handleSearch} className="flex gap-3 max-w-2xl mx-auto">
              <div className="flex-1 relative">
                <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder={tr.hero.search}
                  className="dubai-input pl-11 py-4 text-base"
                />
              </div>
              <button type="submit" className="btn-gold px-8 py-4">
                {tr.hero.cta}
              </button>
            </form>

            {/* Quick stats */}
            <div className="flex items-center justify-center gap-8 mt-10 text-sm text-gray-400">
              <span className="flex items-center gap-1.5"><LuMapPin size={14} className="text-gold-400" /> 15+ Districts</span>
              <span className="flex items-center gap-1.5"><LuTrendingUp size={14} className="text-gold-400" /> AED & USD Pricing</span>
              <span className="flex items-center gap-1.5"><LuShield size={14} className="text-gold-400" /> Verified Listings</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-gold-500/40 rounded-full flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 bg-gold-400 rounded-full" />
        </motion.div>
      </section>

      {/* Featured listings */}
      {featured.length > 0 && (
        <section className="py-20 px-4 max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-gold-400 text-sm font-medium tracking-wider uppercase mb-2">Hand-picked</p>
              <h2 className="text-3xl font-bold text-white">Featured Properties</h2>
            </div>
            <Link href="/listings" className="btn-outline text-sm py-2 px-5">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((listing, i) => (
              <ListingCard key={listing.id} listing={listing} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Districts */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold-400 text-sm font-medium tracking-wider uppercase mb-2">Explore</p>
          <h2 className="text-3xl font-bold text-white">Top Districts</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {TOP_DISTRICTS.map((district, i) => (
            <motion.div
              key={district.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <Link
                href={`/listings?district=${encodeURIComponent(district.name)}`}
                className="block glass-card rounded-xl p-4 text-center hover:border-gold-500/30 transition-all group"
              >
                <span className="text-2xl mb-2 block">{district.emoji}</span>
                <p className="text-sm font-medium text-white group-hover:text-gold-400 transition-colors">
                  {district.name}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">Dubai</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center glass-card rounded-3xl p-12 border border-gold-500/20">
          <h2 className="text-3xl font-bold text-white mb-4">List Your Property Today</h2>
          <p className="text-gray-400 mb-8">Reach thousands of buyers and investors. Feature your listing with AI-generated descriptions.</p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/signup" className="btn-gold px-8 py-3">Get Started Free</Link>
            <Link href="/map" className="btn-outline px-8 py-3">Explore Map</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const TOP_DISTRICTS = [
  { name: "Downtown Dubai", emoji: "🏙️" },
  { name: "Dubai Marina", emoji: "⛵" },
  { name: "Palm Jumeirah", emoji: "🌴" },
  { name: "Business Bay", emoji: "🏢" },
  { name: "DIFC", emoji: "💼" },
  { name: "Jumeirah", emoji: "🏖️" },
  { name: "Arabian Ranches", emoji: "🏡" },
  { name: "JBR", emoji: "🌊" },
  { name: "Mirdif", emoji: "🌿" },
  { name: "Al Barsha", emoji: "🛍️" },
];