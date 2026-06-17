"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const formSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email"),
    company: z.string().optional(),
    phone: z.string().optional(),
    message: z.string().min(10, "Please tell us a bit more"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
    });

    async function onSubmit(data: FormValues) {
        // Send to API route
        const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (res.ok) {
            toast.success("Message sent! We’ll be in touch within a few hours.");
            reset();
        } else {
            toast.error("Something went wrong. Please email us directly.");
        }
    }

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                        Let’s <span className="text-rose-600">talk</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Whether you need one apartment or fourteen, we’re ready to help.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    {/* Contact info */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex gap-4">
                            <Mail className="h-6 w-6 text-rose-600 mt-1" />
                            <div>
                                <h4 className="font-semibold text-gray-900">Email</h4>
                                <p className="text-gray-600">hello@strawburystays.com</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <Phone className="h-6 w-6 text-rose-600 mt-1" />
                            <div>
                                <h4 className="font-semibold text-gray-900">Phone</h4>
                                <p className="text-gray-600">+44 161 123 4567</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <MapPin className="h-6 w-6 text-rose-600 mt-1" />
                            <div>
                                <h4 className="font-semibold text-gray-900">Location</h4>
                                <p className="text-gray-600">Greater Manchester, UK</p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-3">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <Input placeholder="Your name *" {...register("name")} />
                                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                                </div>
                                <div>
                                    <Input placeholder="Email address *" type="email" {...register("email")} />
                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <Input placeholder="Company (optional)" {...register("company")} />
                                </div>
                                <div>
                                    <Input placeholder="Phone (optional)" type="tel" {...register("phone")} />
                                </div>
                            </div>
                            <div>
                                <Textarea
                                    placeholder="Tell us about your requirements... *"
                                    rows={5}
                                    {...register("message")}
                                />
                                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
                            </div>
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-rose-600 hover:bg-rose-700"
                            >
                                {isSubmitting ? "Sending..." : (
                                    <>
                                        <Send className="mr-2 h-4 w-4" /> Send message
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}