"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { motion } from "motion/react";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Properties", href: "#properties" },
    { name: "For Companies", href: "#corporate" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link href="/" className="flex items-center">
                        <Image
                            src="https://peachpuff-dunlin-460956.hostingersite.com/wp-content/uploads/2023/11/Copy-of-Untitled-600-x-270-px.png"
                            alt="Strawbury Stays"
                            width={160}
                            height={72}
                            className="h-14 w-auto object-contain"
                            priority
                        />
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`text-sm font-medium transition-colors ${scrolled
                                        ? "text-gray-700 hover:text-rose-600"
                                        : "text-white/90 hover:text-white"
                                    }`}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a href="#contact">
                            <Button className="bg-rose-600 hover:bg-rose-700 text-white">
                                <Phone className="mr-2 h-4 w-4" /> Talk to us
                            </Button>
                        </a>
                    </div>

                    <div className="md:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <button
                                    className={`p-2 rounded-md ${scrolled ? "text-gray-700" : "text-white"
                                        }`}
                                >
                                    <Menu className="h-6 w-6" />
                                </button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-[250px] bg-white">
                                <div className="flex flex-col space-y-4 mt-8">
                                    {navLinks.map((link) => (
                                        <a
                                            key={link.name}
                                            href={link.href}
                                            className="text-lg font-medium text-gray-800 hover:text-rose-600"
                                        >
                                            {link.name}
                                        </a>
                                    ))}
                                    <a href="#contact">
                                        <Button className="w-full bg-rose-600 hover:bg-rose-700">
                                            Contact
                                        </Button>
                                    </a>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}