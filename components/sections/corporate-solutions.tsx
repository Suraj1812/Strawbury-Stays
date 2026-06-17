import { Building2, FileText, Clock, PhoneCall, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
    {
        icon: <FileText className="h-6 w-6 text-rose-600" />,
        title: "Direct Invoicing",
        desc: "We bill your company directly. No expense claims, no admin nightmares.",
    },
    {
        icon: <Clock className="h-6 w-6 text-rose-600" />,
        title: "Fast Onboarding",
        desc: "Get set up in hours, not days. One point of contact for all bookings.",
    },
    {
        icon: <ShieldCheck className="h-6 w-6 text-rose-600" />,
        title: "Consistent Quality",
        desc: "Every home meets our cleaning & comfort checklist. No surprises.",
    },
    {
        icon: <PhoneCall className="h-6 w-6 text-rose-600" />,
        title: "Human Support",
        desc: "When you call, a real person answers. No bots, no call centre loops.",
    },
];

export default function CorporateSolutions() {
    return (
        <section id="corporate" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="mb-12 lg:mb-0">
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6">
                            A <span className="text-rose-600">reliable partner</span> for your team’s accommodation
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Whether you’re relocating staff, hosting contractors, or
                            accommodating project teams – we remove the friction from corporate
                            housing. No inflated hotel bills, no endless admin.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {benefits.map((b, i) => (
                                <div key={i} className="flex gap-3">
                                    <div className="flex-shrink-0 mt-1">{b.icon}</div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{b.title}</h4>
                                        <p className="text-sm text-gray-600 mt-1">{b.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-10">
                            <a href="#contact">
                                <Button size="lg" className="bg-rose-600 hover:bg-rose-700">
                                    <Building2 className="mr-2 h-5 w-5" /> Become a partner
                                </Button>
                            </a>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-square rounded-2xl bg-gradient-to-br from-rose-100 to-rose-200 flex items-center justify-center">
                            <Building2 className="h-32 w-32 text-rose-400/80" />
                        </div>
                        {/* Optional: add a photo here */}
                    </div>
                </div>
            </div>
        </section>
    );
}