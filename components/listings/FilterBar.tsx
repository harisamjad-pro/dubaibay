"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { ListingFilters, PropertyType } from "@/types";
import { useLocale } from "@/hooks/useLocale";
import { t } from "@/lib/i18n";
import { LuSlidersHorizontal, LuX } from "react-icons/lu";

interface FilterBarProps {
  onFilterChange: (filters: ListingFilters) => void;
}

const PROPERTY_TYPES: PropertyType[] = ["apartment", "villa", "penthouse", "townhouse", "studio", "office"];
const BEDROOM_OPTIONS = [1, 2, 3, 4, 5];

export default function FilterBar({ onFilterChange }: FilterBarProps) {
  const { locale } = useLocale();
  const tr = t(locale);
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState<ListingFilters>({});

  const update = (partial: Partial<ListingFilters>) => {
    setFilters(prev => ({ ...prev, ...partial }));
  };

  const apply = () => {
    onFilterChange(filters);
    setOpen(false);
  };

  const reset = () => {
    setFilters({});
    onFilterChange({});
    setOpen(false);
  };

  const hasFilters = Object.values(filters).some(v => v !== undefined && v !== "");

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
          hasFilters
            ? "border-gold-500 text-gold-400 bg-gold-500/10"
            : "border-dubai-border text-gray-400 hover:border-gray-500"
        }`}
      >
        <LuSlidersHorizontal size={16} />
        {tr.filters.apply}
        {hasFilters && (
          <span className="bg-gold-500 text-black text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
            {Object.values(filters).filter(Boolean).length}
          </span>
        )}
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute top-12 left-0 z-40 glass-card rounded-2xl p-5 w-80 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Filters</h3>
            <button onClick={() => setOpen(false)} className="text-gray-500 hover:text-white">
              <LuX size={16} />
            </button>
          </div>

          {/* Property type */}
          <div className="mb-4">
            <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">{tr.filters.district}</label>
            <div className="flex flex-wrap gap-2">
              {PROPERTY_TYPES.map(type => (
                <button
                  key={type}
                  onClick={() => update({ property_type: filters.property_type === type ? undefined : type })}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all capitalize ${
                    filters.property_type === type
                      ? "bg-gold-500 text-black"
                      : "bg-dubai-border text-gray-400 hover:text-white"
                  }`}
                >
                  {tr.filters[type as keyof typeof tr.filters] as string || type}
                </button>
              ))}
            </div>
          </div>

          {/* Bedrooms */}
          <div className="mb-4">
            <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">{tr.filters.bedrooms}</label>
            <div className="flex gap-2">
              <button
                onClick={() => update({ bedrooms: undefined })}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${!filters.bedrooms ? "bg-gold-500 text-black" : "bg-dubai-border text-gray-400"}`}
              >
                {tr.filters.anyBeds}
              </button>
              {BEDROOM_OPTIONS.map(n => (
                <button
                  key={n}
                  onClick={() => update({ bedrooms: filters.bedrooms === n ? undefined : n })}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${filters.bedrooms === n ? "bg-gold-500 text-black" : "bg-dubai-border text-gray-400"}`}
                >
                  {n}+
                </button>
              ))}
            </div>
          </div>

          {/* Price range */}
          <div className="mb-4 grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">{tr.filters.minPrice}</label>
              <input
                type="number"
                placeholder="0"
                className="dubai-input text-sm py-2"
                value={filters.min_price || ""}
                onChange={e => update({ min_price: e.target.value ? Number(e.target.value) : undefined })}
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">{tr.filters.maxPrice}</label>
              <input
                type="number"
                placeholder="∞"
                className="dubai-input text-sm py-2"
                value={filters.max_price || ""}
                onChange={e => update({ max_price: e.target.value ? Number(e.target.value) : undefined })}
              />
            </div>
          </div>

          {/* District */}
          <div className="mb-5">
            <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">{tr.filters.district}</label>
            <select
              className="dubai-input text-sm py-2"
              value={filters.district || ""}
              onChange={e => update({ district: e.target.value || undefined })}
            >
              <option value="">{tr.filters.allDistricts}</option>
              {translations_en_districts.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button onClick={reset} className="btn-outline text-sm py-2 flex-1">{tr.filters.reset}</button>
            <button onClick={apply} className="btn-gold text-sm py-2 flex-1">{tr.filters.apply}</button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

const translations_en_districts = [
  "Downtown Dubai", "Dubai Marina", "Palm Jumeirah", "Business Bay",
  "JBR", "DIFC", "Arabian Ranches", "Jumeirah", "Mirdif", "Deira",
  "Al Barsha", "Silicon Oasis", "JVC", "Sports City", "Motor City",
];