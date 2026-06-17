"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Maximize, MapPin, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { properties, recentlyViewedKey, type Property } from "@/lib/properties";

function saveRecentlyViewed(property: Property) {
    if (typeof window === "undefined") {
        return;
    }

    const stored = window.localStorage.getItem(recentlyViewedKey);
    let existing: Pick<Property, "id" | "name" | "location" | "images" | "link" | "nightlyRate">[] = [];

    try {
        existing = stored ? JSON.parse(stored) : [];
    } catch {
        existing = [];
    }
    const next = [
        {
            id: property.id,
            name: property.name,
            location: property.location,
            images: property.images,
            link: property.link,
            nightlyRate: property.nightlyRate,
        },
        ...existing.filter((item) => item.id !== property.id),
    ].slice(0, 3);

    window.localStorage.setItem(recentlyViewedKey, JSON.stringify(next));
    window.dispatchEvent(new Event("strawbury-recently-viewed"));
}

export default function Properties() {
    const [currentImage, setCurrentImage] = useState<Record<number, number>>({});

    const nextImage = (propertyId: number, max: number) => {
        setCurrentImage((prev) => ({
            ...prev,
            [propertyId]: ((prev[propertyId] || 0) + 1) % max,
        }));
    };

    const prevImage = (propertyId: number, max: number) => {
        setCurrentImage((prev) => ({
            ...prev,
            [propertyId]: ((prev[propertyId] || 0) - 1 + max) % max,
        }));
    };

    return (
        <section id="properties" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-rose-600 font-semibold text-sm uppercase tracking-widest">Our homes</span>
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3 mb-4">
                        <span className="text-rose-600">Featured</span> properties
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Hand-picked properties with corporate-ready standards, fast booking links, and no hotel markups.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((property, idx) => (
                        <motion.div
                            key={property.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <Card className="group overflow-hidden border-0 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl md:hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)_translateY(-8px)]">
                                <div className="relative h-64 bg-gray-200 overflow-hidden">
                                    <Image
                                        src={property.images[currentImage[property.id] || 0]}
                                        alt={property.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <button
                                        onClick={(e) => { e.preventDefault(); prevImage(property.id, property.images.length); }}
                                        aria-label={`Previous image for ${property.name}`}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                    >
                                        <ChevronLeft className="h-5 w-5 text-gray-700" />
                                    </button>
                                    <button
                                        onClick={(e) => { e.preventDefault(); nextImage(property.id, property.images.length); }}
                                        aria-label={`Next image for ${property.name}`}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                    >
                                        <ChevronRight className="h-5 w-5 text-gray-700" />
                                    </button>

                                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                                        {property.images.map((_, i) => (
                                            <div
                                                key={i}
                                                className={cn(
                                                    "w-2 h-2 rounded-full transition-all duration-300",
                                                    (currentImage[property.id] || 0) === i
                                                        ? "bg-white w-4"
                                                        : "bg-white/50"
                                                )}
                                            />
                                        ))}
                                    </div>

                                    <Badge className="absolute top-3 right-3 bg-green-500 hover:bg-green-600 text-white border-0 shadow-lg">
                                        Available
                                    </Badge>
                                </div>
                                <CardContent className="p-6">
                                    <div className="flex items-center text-gray-500 text-sm mb-3">
                                        <MapPin className="h-3.5 w-3.5 mr-1.5" /> {property.location}
                                    </div>
                                    <h3 className="font-bold text-xl text-gray-900 mb-4 group-hover:text-rose-600 transition-colors">
                                        {property.name}
                                    </h3>
                                    <div className="mb-4 rounded-lg bg-rose-50 px-3 py-2 text-sm font-bold text-rose-700">
                                        From £{property.nightlyRate}/night for corporate stays
                                    </div>
                                    <div className="flex items-center gap-5 text-sm text-gray-600 pb-4 border-b border-gray-100">
                                        <span className="flex items-center"><Bed className="h-4 w-4 mr-1.5" /> {property.beds} beds</span>
                                        <span className="flex items-center"><Bath className="h-4 w-4 mr-1.5" /> {property.baths} bath</span>
                                        <span className="flex items-center"><Maximize className="h-4 w-4 mr-1.5" /> {property.sqft} sqft</span>
                                    </div>
                                    <div className="flex items-center justify-between mt-4">
                                        <a
                                            href={property.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => saveRecentlyViewed(property)}
                                            className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700 font-semibold text-sm group/link"
                                        >
                                            Book Now - No Hotel Markups <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                                        </a>
                                        <a
                                            href={`https://www.google.com/maps?q=${property.lat},${property.lng}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-rose-600 transition text-xs"
                                        >
                                            View coverage
                                        </a>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
