import { Badge } from "@/components/ui/badge";

const industries = [
    "Technology",
    "Healthcare",
    "Construction",
    "Media",
    "Legal",
    "Engineering",
];

export default function TrustBar() {
    return (
        <section className="py-12 bg-gray-50 border-y border-gray-100">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <p className="text-sm font-medium text-gray-500 mb-6">
                    TRUSTED BY PROFESSIONALS IN
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                    {industries.map((industry) => (
                        <Badge
                            key={industry}
                            variant="secondary"
                            className="px-4 py-2 text-sm font-normal bg-white border border-gray-200 text-gray-700 shadow-sm"
                        >
                            {industry}
                        </Badge>
                    ))}
                </div>
            </div>
        </section>
    );
}