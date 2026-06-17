"use client";
import { motion } from "motion/react";
import { FileText, Clock, ShieldCheck, PhoneCall, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
    {
        icon: <FileText className="h-6 w-6" />,
        title: "Direct Invoicing",
        desc: "We bill your company directly. No expense claims, no admin nightmares.",
    },
    {
        icon: <Clock className="h-6 w-6" />,
        title: "Fast Onboarding",
        desc: "Get set up in hours, not days. One point of contact for all bookings.",
    },
    {
        icon: <ShieldCheck className="h-6 w-6" />,
        title: "Consistent Quality",
        desc: "Every home meets our cleaning & comfort checklist. No surprises.",
    },
    {
        icon: <PhoneCall className="h-6 w-6" />,
        title: "Human Support",
        desc: "When you call, a real person answers. No bots, no call centre loops.",
    },
];

export default function CorporateSolutions() {
    return (
        <section id="corporate" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-rose-600 font-semibold text-sm uppercase tracking-widest">For companies</span>
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3 mb-6">
                            A <span className="text-rose-600">reliable partner</span> for your team's accommodation
                        </h2>
                        <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                            Whether you're relocating staff, hosting contractors, or
                            accommodating project teams – we remove the friction from corporate
                            housing.
                        </p>

                        <div className="space-y-6">
                            {benefits.map((b, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.1 }}
                                    className="flex gap-4"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600">
                                        {b.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 text-lg">{b.title}</h4>
                                        <p className="text-gray-600 mt-1">{b.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            className="mt-10"
                        >
                            <a href="#contact">
                                <Button size="lg" className="bg-rose-600 hover:bg-rose-700 text-white rounded-full px-8 py-7 text-lg group shadow-lg shadow-rose-600/25">
                                    <Building2 className="mr-2 h-5 w-5" /> Become a partner
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="relative mt-12 lg:mt-0"
                    >
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="https://strawburystays.com/wp-content/uploads/2025/04/shutterstock_2290323429-scaled.jpg"
                                alt="Corporate housing"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                                    <ShieldCheck className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900">98%</div>
                                    <div className="text-sm text-gray-500">Client satisfaction</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}