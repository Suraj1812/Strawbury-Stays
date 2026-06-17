"use client";
import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const properties = [
    { name: "Stockport – 2 Bed", lat: 53.4084, lng: -2.1496 },
    { name: "Bury Town – 2 Bed", lat: 53.5935, lng: -2.2985 },
    { name: "Etihad Campus – 2 Bed", lat: 53.4831, lng: -2.2004 },
];

export default function MapSection() {
    useEffect(() => {
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
            iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
            shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
        });
    }, []);

    return (
        <section className="py-0">
            <MapContainer center={[53.48, -2.24]} zoom={11} scrollWheelZoom={false} className="h-[500px] w-full z-0">
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {properties.map((p, i) => (
                    <Marker key={i} position={[p.lat, p.lng]}>
                        <Popup>{p.name}</Popup>
                    </Marker>
                ))}
            </MapContainer>
        </section>
    );
}