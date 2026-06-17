"use client";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        quote:
            "Strawbury Stays took the stress out of housing our project team in Manchester. Fast, flexible, and the apartments were spotless.",
        author: "Sarah L.",
        role: "HR Director, TechCorp",
    },
    {
        quote:
            "The direct invoicing is a game‑changer. We've used them for three projects now – always a seamless experience.",
        author: "Mark T.",
        role: "Operations Manager, BuildRight Construction",
    },
    {
        quote:
            "Real humans, real homes. Our engineers felt genuinely looked after during their 8‑week stay.",
        author: "Priya K.",
        role: "Project Lead, MedEquip Ltd.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-rose-600 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3">
                        Trusted by <span className="text-rose-600">teams like yours</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.15 }}
                        >
                            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                                <CardContent className="p-8">
                                    <Quote className="h-10 w-10 text-rose-200 mb-4" />
                                    <div className="flex mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="h-5 w-5 fill-rose-400 text-rose-400" />
                                        ))}
                                    </div>
                                    <p className="text-gray-700 leading-relaxed mb-6">"{t.quote}"</p>
                                    <div className="border-t border-gray-100 pt-4">
                                        <p className="font-semibold text-gray-900">{t.author}</p>
                                        <p className="text-sm text-gray-500">{t.role}</p>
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