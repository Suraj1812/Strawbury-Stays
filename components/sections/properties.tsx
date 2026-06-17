"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Maximize, MapPin, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const properties = [
    {
        id: 1,
        name: "Bright & Elegant 2-Bedroom Stay",
        location: "Stockport, Greater Manchester",
        beds: 2,
        baths: 1,
        sqft: 680,
        images: [
            "https://strawburystays.com/wp-content/uploads/2025/04/Copy-of-1000346864-680x510.jpg",
            "https://strawburystays.com/wp-content/uploads/2025/04/shutterstock_2041568867-scaled.jpg",
        ],
        available: true,
        lat: 53.4084,
        lng: -2.1496,
        link: "https://bookings.strawburystays.com/en/bright-elegant-2-bedroom-stay-in-stockport",
    },
    {
        id: 2,
        name: "Comfy Apartment with Free Parking",
        location: "Bury Town, Greater Manchester",
        beds: 2,
        baths: 1,
        sqft: 750,
        images: [
            "https://strawburystays.com/wp-content/uploads/2025/04/shutterstock_2439777605-680x510.jpg",
            "https://strawburystays.com/wp-content/uploads/2025/04/bury-market.jpg",
        ],
        available: true,
        lat: 53.5935,
        lng: -2.2985,
        link: "https://bookings.strawburystays.com/en/comfy-entire-apartment-with-free-parking-in-bury-town",
    },
    {
        id: 3,
        name: "2BR Apt – Etihad Stadium, City Access",
        location: "Etihad Campus, Manchester",
        beds: 2,
        baths: 1,
        sqft: 700,
        images: [
            "https://strawburystays.com/wp-content/uploads/2025/04/shutterstock_1955126611-680x510.jpg",
            "https://strawburystays.com/wp-content/uploads/2025/04/Bedroom1-680x510.png",
        ],
        available: true,
        lat: 53.4831,
        lng: -2.2004,
        link: "https://bookings.strawburystays.com/en/2br-apt-etihad-stadium-city-access-sleeps-6",
    },
];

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
                        Hand‑picked properties that meet our high standards. More available on request.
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
                            <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 border-0 shadow-md">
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
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                    >
                                        <ChevronLeft className="h-5 w-5 text-gray-700" />
                                    </button>
                                    <button
                                        onClick={(e) => { e.preventDefault(); nextImage(property.id, property.images.length); }}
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
                                            className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700 font-semibold text-sm group/link"
                                        >
                                            Book now <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                                        </a>
                                        <a
                                            href={`https://www.google.com/maps?q=${property.lat},${property.lng}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-rose-600 transition text-xs"
                                        >
                                            View on map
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