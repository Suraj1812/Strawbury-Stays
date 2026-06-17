"use client";
import { motion } from "motion/react";
import { Wifi, CalendarRange, UserCheck, Headphones, CookingPot, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
    {
        icon: <CookingPot className="h-7 w-7" />,
        title: "Proper Kitchens",
        desc: "Full kitchens, not just a microwave. Cook, eat, and live like at home.",
    },
    {
        icon: <Wifi className="h-7 w-7" />,
        title: "Fast Wi‑Fi & Workspaces",
        desc: "Dedicated work areas with high-speed internet for remote teams and project leads.",
    },
    {
        icon: <CalendarRange className="h-7 w-7" />,
        title: "Flexible Stays",
        desc: "From a few weeks to several months. Extend or shorten without hassle.",
    },
    {
        icon: <UserCheck className="h-7 w-7" />,
        title: "Self Check‑In",
        desc: "Arrive any time. Secure keyless entry means no waiting around.",
    },
    {
        icon: <Headphones className="h-7 w-7" />,
        title: "Dedicated Support",
        desc: "Real humans, not bots. A team that picks up the phone when your team needs help.",
    },
    {
        icon: <ShieldCheck className="h-7 w-7" />,
        title: "Consistent Quality",
        desc: "Every home meets our cleaning & comfort checklist. No surprises.",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
    return (
        <section id="services" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <span className="text-rose-600 font-semibold text-sm uppercase tracking-widest">Hotel-grade reliability</span>
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3 mb-4">
                        Everything your team needs, <span className="text-rose-600">ready now</span>
                    </h2>
                    <p className="text-lg text-gray-600">
                        Fully serviced homes with the standards companies expect and the speed hotels cannot match.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {services.map((service, idx) => (
                        <motion.div key={idx} variants={itemVariants}>
                            <Card className="group h-full border border-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-rose-100 hover:shadow-xl md:hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)_translateY(-8px)]">
                                <CardContent className="p-8">
                                    <div className="w-14 h-14 rounded-lg bg-rose-50 flex items-center justify-center text-rose-600 mb-5 group-hover:bg-rose-600 group-hover:text-white transition-all duration-300">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
