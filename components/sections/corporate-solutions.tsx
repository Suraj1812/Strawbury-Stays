"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { FileText, Clock, ShieldCheck, PhoneCall } from "lucide-react";
import BookingFlow from "@/components/conversion/booking-flow";

const benefits = [
    {
        icon: <FileText className="h-6 w-6" />,
        title: "Direct Invoicing",
        desc: "We bill your company directly. No expense claims, no admin nightmares.",
    },
    {
        icon: <Clock className="h-6 w-6" />,
        title: "Fast Onboarding",
        desc: "Get set up in hours, not days. One human point of contact for all bookings.",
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
                            A <span className="text-rose-600">reliable partner</span> for team accommodation
                        </h2>
                        <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                            Whether you are relocating staff, hosting contractors, or
                            accommodating project teams - we remove the friction from corporate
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
                            <BookingFlow
                                triggerLabel="Stop Overpaying Hotels"
                                triggerClassName="rounded-full bg-rose-600 text-white hover:bg-rose-700 shadow-lg shadow-rose-600/25"
                            />
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="relative mt-12 lg:mt-0"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-2xl">
                            <Image
                                src="https://strawburystays.com/wp-content/uploads/2025/04/shutterstock_2290323429-scaled.jpg"
                                alt="Corporate housing"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                        <div className="absolute -bottom-6 -left-6 rounded-lg border border-gray-100 bg-white p-6 shadow-xl">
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
