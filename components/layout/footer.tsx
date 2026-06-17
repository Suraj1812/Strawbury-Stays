import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    <div className="lg:col-span-2">
                        <Image
                            src="https://strawburystays.com/wp-content/uploads/2023/11/logo-white.png"
                            alt="Strawbury Stays"
                            width={180}
                            height={80}
                            className="h-16 w-auto object-contain mb-6"
                        />
                        <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
                            Serviced homes for teams on the move – across Greater Manchester. Real homes, real service.
                        </p>
                        <div className="flex gap-3">
                            {[
                                { name: "Facebook", href: "https://www.facebook.com/people/StrawBury-Stays/61573038245746/" },
                                { name: "Instagram", href: "https://www.instagram.com/strawburystays/" },
                                { name: "LinkedIn", href: "https://www.linkedin.com/company/strawbury-stays/" },
                            ].map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-full bg-gray-800 hover:bg-rose-600 text-gray-400 hover:text-white text-sm transition-all duration-300"
                                >
                                    {social.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {[
                                { name: "Home", href: "#home" },
                                { name: "Services", href: "#services" },
                                { name: "Properties", href: "#properties" },
                                { name: "For Companies", href: "#corporate" },
                                { name: "All Properties", href: "https://bookings.strawburystays.com/en/all-properties" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="hover:text-rose-400 transition">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3">
                                <MapPin className="h-4 w-4 text-rose-400 flex-shrink-0" /> Greater Manchester, UK
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-rose-400 flex-shrink-0" /> hello@strawburystays.com
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-rose-400 flex-shrink-0" /> +44 161 123 4567
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-1">
                        <h4 className="text-white font-semibold mb-6">Stay updated</h4>
                        <div className="flex gap-2">
                            <Input placeholder="Your email" className="rounded-xl bg-gray-800 border-gray-700 text-white h-11" />
                            <Button size="icon" className="bg-rose-600 hover:bg-rose-700 rounded-xl h-11 w-11 flex-shrink-0">
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Strawbury Stays. All rights reserved.</p>
                    <a href="https://suitsyoumedia.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition">
                        Site by Suits You Media
                    </a>
                </div>
            </div>
        </footer>
    );
}