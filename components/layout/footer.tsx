import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Strawbury<span className="text-rose-400">.</span>Stays
                        </h3>
                        <p className="text-gray-400 mb-4">
                            Serviced homes for teams on the move – across Greater Manchester.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.facebook.com/people/StrawBury-Stays/61573038245746/" target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition">Facebook</a>
                            <a href="https://www.instagram.com/strawburystays/" target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition">Instagram</a>
                            <a href="https://www.linkedin.com/company/strawbury-stays/" target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition">LinkedIn</a>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#home" className="hover:text-rose-400 transition">Home</a></li>
                            <li><a href="#services" className="hover:text-rose-400 transition">Services</a></li>
                            <li><a href="#properties" className="hover:text-rose-400 transition">Properties</a></li>
                            <li><a href="#corporate" className="hover:text-rose-400 transition">For Companies</a></li>
                            <li><a href="https://bookings.strawburystays.com/en/all-properties" target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition">All Properties</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-rose-400" /> Greater Manchester, UK
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-rose-400" /> hello@strawburystays.com
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-rose-400" /> +44 161 123 4567
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Strawbury Stays. All rights reserved. | <a href="https://suitsyoumedia.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition">Site by Suits You Media</a>
                </div>
            </div>
        </footer>
    );
}