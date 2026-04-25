"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
// import { Search, LayoutGrid, Map as MapIcon, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
// import { createClient } from "@/lib/supabase/client";
import ListingCard from "@/components/listings/ListingCard";
import FilterBar from "@/components/listings/FilterBar";
import PropertyMap from "@/components/map/PropertyMap";
import type { Listing, ListingFilters } from "@/types";
import { useLocale } from "@/hooks/useLocale";
import { t } from "@/lib/i18n";
import { LuLayoutGrid, LuMap, LuMapPin, LuSearch } from "react-icons/lu";

export default function ListingsPage() {
  const { locale } = useLocale();
  const tr = t(locale);
  const searchParams = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"grid" | "map">("grid");
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [filters, setFilters] = useState<ListingFilters>({
    district: searchParams.get("district") || undefined,
  });
  // const supabase = createClient();

  // const fetchListings = useCallback(async () => {
  //   setLoading(true);
  //   let query = supabase
  //     .from("listings")
  //     .select("*")
  //     .eq("status", "active")
  //     .order("is_featured", { ascending: false })
  //     .order("created_at", { ascending: false });

  //   if (filters.property_type) query = query.eq("property_type", filters.property_type);
  //   if (filters.bedrooms) query = query.gte("bedrooms", filters.bedrooms);
  //   if (filters.min_price) query = query.gte("price", filters.min_price);
  //   if (filters.max_price) query = query.lte("price", filters.max_price);
  //   if (filters.district) query = query.eq("district", filters.district);
  //   if (search) query = query.ilike("title", `%${search}%`);

  //   const { data } = await query;
  //   setListings(data || []);
  //   setLoading(false);
  // }, [filters, search]);

  // useEffect(() => { fetchListings(); }, [fetchListings]);

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Header */}
      <div className="bg-dubai-card border-b border-dubai-border sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === "Enter" && fetchListings()}
              placeholder={tr.hero.search}
              className="dubai-input pl-9 py-2.5 text-sm"
            />
          </div>

          <FilterBar onFilterChange={setFilters} />

          {/* Count */}
          <span className="text-gray-500 text-sm hidden sm:block">
            {listings.length} properties
          </span>

          {/* View toggle */}
          <div className="flex items-center border border-dubai-border rounded-xl overflow-hidden">
            <button
              onClick={() => setView("grid")}
              className={`p-2.5 transition-colors ${view === "grid" ? "bg-gold-500 text-black" : "text-gray-400 hover:text-white"}`}
            >
              <LuLayoutGrid size={16} />
            </button>
            <button
              onClick={() => setView("map")}
              className={`p-2.5 transition-colors ${view === "map" ? "bg-gold-500 text-black" : "text-gray-400 hover:text-white"}`}
            >
              <LuMapPin size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 mt-6">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <LuMap className="animate-spin text-gold-400" size={32} />
          </div>
        ) : view === "grid" ? (
          listings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {listings.map((listing, i) => (
                <ListingCard key={listing.id} listing={listing} index={i} />
              ))}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24 text-gray-500">
              <p className="text-xl mb-2">No properties found</p>
              <p className="text-sm">Try adjusting your filters or search term</p>
            </motion.div>
          )
        ) : (
          <div className="h-[calc(100vh-200px)] rounded-2xl overflow-hidden">
            <PropertyMap listings={listings} />
          </div>
        )}
      </div>
    </div>
  );
}