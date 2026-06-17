export type Property = {
  id: number;
  name: string;
  shortName: string;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  images: string[];
  available: boolean;
  lat: number;
  lng: number;
  nightlyRate: number;
  link: string;
};

export const properties: Property[] = [
  {
    id: 1,
    name: "Bright & Elegant 2-Bedroom Stay",
    shortName: "Stockport 2 Bed",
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
    nightlyRate: 108,
    link: "https://bookings.strawburystays.com/en/bright-elegant-2-bedroom-stay-in-stockport",
  },
  {
    id: 2,
    name: "Comfy Apartment with Free Parking",
    shortName: "Bury Town 2 Bed",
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
    nightlyRate: 102,
    link: "https://bookings.strawburystays.com/en/comfy-entire-apartment-with-free-parking-in-bury-town",
  },
  {
    id: 3,
    name: "2BR Apt - Etihad Stadium, City Access",
    shortName: "Etihad Campus 2 Bed",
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
    nightlyRate: 114,
    link: "https://bookings.strawburystays.com/en/2br-apt-etihad-stadium-city-access-sleeps-6",
  },
];

export const allPropertiesLink = "https://bookings.strawburystays.com/en/all-properties";

export const recentlyViewedKey = "strawbury-recently-viewed";
