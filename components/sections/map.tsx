"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import { motion } from "motion/react";
import { MapPin, Navigation, Timer } from "lucide-react";
import { properties } from "@/lib/properties";
import { cn } from "@/lib/utils";

type CircleFeatureCollection = {
  type: "FeatureCollection";
  features: {
    type: "Feature";
    properties: {
      id: number;
      name: string;
    };
    geometry: {
      type: "Polygon";
      coordinates: number[][][];
    };
  }[];
};

function circleCoordinates(lng: number, lat: number, radiusKm: number) {
  const points = 72;
  const coordinates: number[][] = [];
  const latRadius = radiusKm / 110.574;
  const lngRadius = radiusKm / (111.32 * Math.cos((lat * Math.PI) / 180));

  for (let i = 0; i <= points; i += 1) {
    const angle = (i / points) * Math.PI * 2;
    coordinates.push([
      lng + lngRadius * Math.cos(angle),
      lat + latRadius * Math.sin(angle),
    ]);
  }

  return coordinates;
}

const coverageData: CircleFeatureCollection = {
  type: "FeatureCollection",
  features: properties.map((property) => ({
    type: "Feature",
    properties: {
      id: property.id,
      name: property.name,
    },
    geometry: {
      type: "Polygon",
      coordinates: [circleCoordinates(property.lng, property.lat, 4.2)],
    },
  })),
};

export default function MapSection() {
  const mapNode = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [ready, setReady] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  useEffect(() => {
    if (!mapNode.current || !token || mapRef.current) {
      return;
    }

    mapboxgl.accessToken = token;

    const map = new mapboxgl.Map({
      container: mapNode.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [-2.245, 53.483],
      zoom: 9.8,
      pitch: 35,
      bearing: -8,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), "top-right");

    map.on("load", () => {
      map.addSource("coverage", {
        type: "geojson",
        data: coverageData,
      });

      map.addLayer({
        id: "coverage-fill",
        type: "fill",
        source: "coverage",
        paint: {
          "fill-color": "#e11d48",
          "fill-opacity": 0.12,
        },
      });

      map.addLayer({
        id: "coverage-line",
        type: "line",
        source: "coverage",
        paint: {
          "line-color": "#e11d48",
          "line-width": 2,
          "line-opacity": 0.4,
        },
      });

      properties.forEach((property) => {
        const markerNode = document.createElement("div");
        markerNode.className = "mapbox-pulse-marker";

        new mapboxgl.Marker(markerNode)
          .setLngLat([property.lng, property.lat])
          .setPopup(
            new mapboxgl.Popup({ offset: 24 }).setHTML(
              `<strong>${property.shortName}</strong><br>${property.location}<br>From £${property.nightlyRate}/night`
            )
          )
          .addTo(map);
      });

      setReady(true);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [token]);

  return (
    <section id="coverage" className="bg-gray-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end"
        >
          <div>
            <span className="text-sm font-bold uppercase text-rose-300">
              Manchester coverage map
            </span>
            <h2 className="mt-3 text-3xl font-black sm:text-5xl">
              90% of Manchester within 15 minutes.
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-white/65">
              Pulsing property hubs cover Stockport, Bury, Etihad Campus, and the
              core corporate corridors your teams actually use.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            {[
              ["3", "Live hubs"],
              ["15m", "Typical reach"],
              ["24/7", "Support"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg bg-white/10 p-4 text-center">
                <div className="text-2xl font-black">{value}</div>
                <div className="text-white/55">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="relative min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-gray-900 shadow-2xl shadow-black/30"
        >
          {token ? (
            <div ref={mapNode} className="absolute inset-0" />
          ) : (
            <FallbackCoverageMap />
          )}

          <div className="absolute left-4 top-4 z-10 rounded-lg border border-white/15 bg-gray-950/80 p-4 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-2 text-sm font-bold text-green-300">
              <span className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" />
              {token ? (ready ? "Mapbox coverage live" : "Loading Mapbox") : "Coverage preview"}
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-white/65">
              <Timer className="h-3.5 w-3.5" />
              15-minute Manchester access rings
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FallbackCoverageMap() {
  const positions = [
    "left-[58%] top-[49%]",
    "left-[37%] top-[26%]",
    "left-[66%] top-[66%]",
  ];

  return (
    <div className="absolute inset-0 bg-[url('https://strawburystays.com/wp-content/uploads/2023/08/Explore-Manchester-scaled.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-gray-950/65" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:46px_46px]" />
      {properties.map((property, index) => (
        <div
          key={property.id}
          className={cn("absolute -translate-x-1/2 -translate-y-1/2", positions[index])}
        >
          <span className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-rose-400/35 bg-rose-600/15 animate-ping" />
          <span className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-rose-300/40 bg-rose-500/10" />
          <div className="relative flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-bold text-gray-950 shadow-xl">
            <MapPin className="h-4 w-4 text-rose-600" />
            {property.shortName}
          </div>
        </div>
      ))}
      <div className="absolute bottom-5 right-5 rounded-lg bg-white/95 p-4 text-gray-950 shadow-xl">
        <div className="flex items-center gap-2 font-black">
          <Navigation className="h-4 w-4 text-rose-600" />
          Greater Manchester
        </div>
        <div className="mt-1 text-sm text-gray-500">
          Add NEXT_PUBLIC_MAPBOX_TOKEN for live Mapbox tiles
        </div>
      </div>
    </div>
  );
}
