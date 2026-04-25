"use client";

import { useRef, useCallback, useState } from "react";
import Map, { Marker, Popup, NavigationControl } from "react-map-gl";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { Listing } from "@/types";
import { useLocale } from "@/hooks/useLocale";
import { LuMapPin, LuX } from "react-icons/lu";
import type { MapMouseEvent } from "react-map-gl";

interface ViewportState {
  latitude: number;
  longitude: number;
  zoom: number;
}

interface PropertyMapProps {
  listings: Listing[];
  initialViewport?: ViewportState;
}

export default function PropertyMap({
  listings,
  initialViewport = { latitude: 25.2048, longitude: 55.2708, zoom: 11 },
}: PropertyMapProps) {
  const { locale } = useLocale();
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const mapRef = useRef(null);

  const formatPrice = (price: number, currency: string) =>
    `${currency} ${new Intl.NumberFormat("en-AE", { notation: "compact" }).format(price)}`;

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden relative">
      <Map
        ref={mapRef}
        mapboxApiAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
        initialViewState={initialViewport}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
      >
        <NavigationControl position="top-right" />

        {listings.map(listing => (
          <Marker
            key={listing.id}
            latitude={listing.latitude}
            longitude={listing.longitude}
            onClick={e => {
              e.originalEvent.stopPropagation();
              setSelectedListing(listing);
            }}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`cursor-pointer flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold shadow-lg transition-all ${
                listing.is_featured
                  ? "bg-gold-500 text-black featured-pulse"
                  : "bg-dubai-card border border-dubai-border text-white hover:border-gold-500"
              }`}
            >
              <LuMapPin size={10} />
              {formatPrice(listing.price, listing.currency)}
            </motion.div>
          </Marker>
        ))}

        {/* Popup */}
        <AnimatePresence>
          {selectedListing && (
            <Popup
              latitude={selectedListing.latitude}
              longitude={selectedListing.longitude}
              onClose={() => setSelectedListing(null)}
              closeButton={false}
              offset={20}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="min-w-48"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gold-400 font-bold text-sm">
                      {selectedListing.currency} {selectedListing.price.toLocaleString()}
                    </p>
                    <p className="text-white text-xs font-medium line-clamp-1">
                      {locale === "ar" && selectedListing.title_ar ? selectedListing.title_ar : selectedListing.title}
                    </p>
                  </div>
                  <button onClick={() => setSelectedListing(null)} className="text-gray-500 hover:text-white ml-2">
                    <LuX size={14} />
                  </button>
                </div>
                <p className="text-gray-400 text-xs mb-2">{selectedListing.district} • {selectedListing.bedrooms}BR</p>
                <Link
                  href={`/listings/${selectedListing.id}`}
                  className="block text-center bg-gold-500 hover:bg-gold-600 text-black text-xs font-semibold py-1.5 rounded-lg transition-colors"
                >
                  View Details
                </Link>
              </motion.div>
            </Popup>
          )}
        </AnimatePresence>
      </Map>
    </div>
  );
}