"use client";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Maximize, MapPin } from "lucide-react";
import { useState } from "react";

const properties = [
    {
        id: 1,
        name: "Bright & Elegant 2-Bedroom Stay",
        location: "Stockport, Greater Manchester",
        beds: 2,
        baths: 1,
        sqft: 680,
        img: "https://strawburystays.com/wp-content/uploads/2025/04/Copy-of-1000346864-680x510.jpg",
        available: true,
        lat: 53.4084,
        lng: -2.1496,
        link: "https://bookings.strawburystays.com/en/bright-elegant-2-bedroom-stay-in-stockport",
    },
    {
        id: 2,
        name: "Comfy Entire Apartment with Free Parking",
        location: "Bury Town, Greater Manchester",
        beds: 2,
        baths: 1,
        sqft: 750,
        img: "https://strawburystays.com/wp-content/uploads/2025/04/shutterstock_2439777605-680x510.jpg",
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
        img: "https://strawburystays.com/wp-content/uploads/2025/04/shutterstock_1955126611-680x510.jpg",
        available: true,
        lat: 53.4831,
        lng: -2.2004,
        link: "https://bookings.strawburystays.com/en/2br-apt-etihad-stadium-city-access-sleeps-6",
    },
];

export default function Properties() {
    const [imgSrc, setImgSrc] = useState<Record<number, string>>({});

    return (
        <section id="properties" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                        Our <span className="text-rose-600">featured homes</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        Hand‑picked properties that meet our high standards. More available on request.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((property) => (
                        <Card key={property.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
                            <div className="relative h-56 bg-gray-200 overflow-hidden">
                                <Image
                                    src={imgSrc[property.id] || property.img}
                                    alt={property.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    onError={() =>
                                        setImgSrc((prev) => ({
                                            ...prev,
                                            [property.id]: "https://strawburystays.com/wp-content/uploads/2025/04/shutterstock_2041568867-scaled.jpg",
                                        }))
                                    }
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                {property.available && (
                                    <Badge className="absolute top-3 left-3 bg-green-500 hover:bg-green-600 text-white">Available</Badge>
                                )}
                            </div>
                            <CardHeader>
                                <div>
                                    <h3 className="font-semibold text-lg">{property.name}</h3>
                                    <div className="flex items-center text-gray-500 text-sm mt-1">
                                        <MapPin className="h-3 w-3 mr-1" /> {property.location}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                    <span className="flex items-center"><Bed className="h-4 w-4 mr-1" /> {property.beds} beds</span>
                                    <span className="flex items-center"><Bath className="h-4 w-4 mr-1" /> {property.baths} bath</span>
                                    <span className="flex items-center"><Maximize className="h-4 w-4 mr-1" /> {property.sqft} sqft</span>
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-between items-center">
                                <a href={property.link} target="_blank" rel="noopener noreferrer" className="text-rose-600 hover:text-rose-700 font-medium text-sm">
                                    Book now →
                                </a>
                                <a
                                    href={`https://www.google.com/maps?q=${property.lat},${property.lng}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-rose-600 transition text-sm"
                                >
                                    View map
                                </a>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}