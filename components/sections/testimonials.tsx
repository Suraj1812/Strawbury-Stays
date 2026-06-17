import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
    {
        quote:
            "Strawbury Stays took the stress out of housing our project team in Manchester. Fast, flexible, and the apartments were spotless.",
        author: "Sarah L.",
        role: "HR Director, TechCorp",
    },
    {
        quote:
            "The direct invoicing is a game‑changer. We’ve used them for three projects now – always a seamless experience.",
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
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                        Trusted by <span className="text-rose-600">teams like yours</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <Card key={idx} className="border border-gray-100 shadow-sm">
                            <CardContent className="pt-6">
                                <div className="flex mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-5 w-5 fill-rose-400 text-rose-400" />
                                    ))}
                                </div>
                                <p className="text-gray-700 italic mb-4">“{t.quote}”</p>
                                <div>
                                    <p className="font-semibold text-gray-900">{t.author}</p>
                                    <p className="text-sm text-gray-500">{t.role}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}