import { Wifi, CalendarRange, UserCheck, Headphones, CookingPot } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
    {
        icon: <CookingPot className="h-8 w-8 text-rose-600" />,
        title: "Proper Kitchens",
        desc: "Full kitchens, not just a microwave. Cook, eat, and live like at home.",
    },
    {
        icon: <Wifi className="h-8 w-8 text-rose-600" />,
        title: "Fast Wi‑Fi & Workspaces",
        desc: "Dedicated work areas with high‑speed internet – ideal for remote work.",
    },
    {
        icon: <CalendarRange className="h-8 w-8 text-rose-600" />,
        title: "Flexible Stays",
        desc: "From a few weeks to several months. Extend or shorten without hassle.",
    },
    {
        icon: <UserCheck className="h-8 w-8 text-rose-600" />,
        title: "Self Check‑In",
        desc: "Arrive any time. Secure keyless entry means no waiting around.",
    },
    {
        icon: <Headphones className="h-8 w-8 text-rose-600" />,
        title: "Dedicated Support",
        desc: "Real humans, not bots. A team that picks up the phone when you need help.",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                        Everything you need, <span className="text-rose-600">ready when you are</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        We take care of the details so your team can focus on what matters.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <Card key={idx} className="border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader>
                                <div className="mb-4">{service.icon}</div>
                                <CardTitle className="text-xl">{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600">{service.desc}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}