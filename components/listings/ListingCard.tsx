"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import type { Listing } from "@/types";
import { useLocale } from "@/hooks/useLocale";
import { t } from "@/lib/i18n";
import { LuBath, LuBed, LuMapPin, LuMaximize2, LuStar } from "react-icons/lu";

interface ListingCardProps {
  listing: Listing;
  index?: number;
}

export default function ListingCard({ listing, index = 0 }: ListingCardProps) {
  const { locale } = useLocale();
  const tr = t(locale);

  const title = locale === "ar" && listing.title_ar ? listing.title_ar : listing.title;
  const district = listing.district;
  const imageUrl = listing.images?.[0] || "https://images.unsplash.com/photo-1582407947304-fd86f28f958f?w=800";

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(locale === "ar" ? "ar-AE" : "en-AE").format(price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group glass-card rounded-2xl overflow-hidden hover:border-gold-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/5"
    >
      {/* Image */}
      <Link href={`/listings/${listing.id}`}>
        <div className="relative h-52 overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Featured badge */}
          {listing.is_featured && (
            <div className="absolute top-3 left-3 flex items-center gap-1 bg-gold-500 text-black text-xs font-bold px-2.5 py-1 rounded-full featured-pulse">
              <LuStar size={10} fill="black" />
              {tr.listing.featured}
            </div>
          )}
          {/* Type badge */}
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full capitalize">
            {listing.property_type}
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Price */}
        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-xl font-bold text-gold-400">
            {listing.currency} {formatPrice(listing.price)}
          </span>
        </div>

        {/* Title */}
        <Link href={`/listings/${listing.id}`}>
          <h3 className="font-semibold text-white mb-1 line-clamp-1 group-hover:text-gold-400 transition-colors">
            {title}
          </h3>
        </Link>

        {/* Location */}
        <div className="flex items-center gap-1 text-gray-400 text-sm mb-3">
          <LuMapPin size={12} />
          <span>{district}, Dubai</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-gray-400 text-sm pt-3 border-t border-dubai-border">
          <span className="flex items-center gap-1">
            <LuBed size={14} className="text-gold-500" />
            {listing.bedrooms} {tr.listing.bedrooms}
          </span>
          <span className="flex items-center gap-1">
            <LuBath size={14} className="text-gold-500" />
            {listing.bathrooms}
          </span>
          <span className="flex items-center gap-1 ml-auto">
            <LuMaximize2 size={14} className="text-gold-500" />
            {listing.area_sqft.toLocaleString()} {tr.listing.sqft}
          </span>
        </div>
      </div>
    </motion.div>
  );
}