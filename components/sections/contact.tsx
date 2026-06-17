"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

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
        const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (res.ok) {
            toast.success("Message sent. Human support is on it.");
            reset();
        } else {
            toast.error("Something went wrong. Please email us directly.");
        }
    }

    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-rose-600 font-semibold text-sm uppercase tracking-widest">Get a human</span>
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mt-3 mb-4">
                        House your team <span className="text-rose-600">in 24 hours</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto">
                        Whether you need one apartment or fourteen, a real person will move fast.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2 space-y-8"
                    >
                        <div className="space-y-6">
                            {[
                                { icon: <Mail className="h-5 w-5" />, title: "Email", value: "hello@strawburystays.com", href: "mailto:hello@strawburystays.com" },
                                { icon: <Phone className="h-5 w-5" />, title: "Phone", value: "+44 161 123 4567", href: "tel:+441611234567" },
                                { icon: <MapPin className="h-5 w-5" />, title: "Location", value: "Greater Manchester, UK", href: null },
                                { icon: <Clock className="h-5 w-5" />, title: "Response time", value: "Average 4 minutes", href: null },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{item.title}</h4>
                                        {item.href ? (
                                            <a href={item.href} className="text-gray-600 hover:text-rose-600 transition">
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-gray-600">{item.value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-lg overflow-hidden h-48 shadow-lg">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d75993.44325565057!2d-2.3214134846730573!3d53.48075926185028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487a4d4c5226f5db%3A0xd9be143804fe6baa!2sManchester!5e0!3m2!1sen!2suk!4v1717000000000"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-3"
                    >
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <Input placeholder="Your name *" {...register("name")} className="h-12 rounded-xl" />
                                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                                </div>
                                <div>
                                    <Input placeholder="Email address *" type="email" {...register("email")} className="h-12 rounded-xl" />
                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <Input placeholder="Company (optional)" {...register("company")} className="h-12 rounded-xl" />
                                <Input placeholder="Phone (optional)" type="tel" {...register("phone")} className="h-12 rounded-xl" />
                            </div>
                            <Textarea
                                placeholder="Team size, dates, Manchester area... *"
                                rows={5}
                                {...register("message")}
                                className="rounded-xl resize-none"
                            />
                            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-rose-600 hover:bg-rose-700 text-white rounded-xl h-14 text-lg shadow-lg shadow-rose-600/25 hover:shadow-rose-600/40 transition-all"
                            >
                                {isSubmitting ? (
                                    "Sending..."
                                ) : (
                                    <>
                                        <Send className="mr-2 h-5 w-5" /> House Your Team in 24 Hours
                                    </>
                                )}
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
