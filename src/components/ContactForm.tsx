"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Send, Loader2, CheckCircle2 } from "lucide-react";

export function ContactForm() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("loading");

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to send");

            setStatus("success");
            (e.target as HTMLFormElement).reset();
        } catch (error) {
            console.error(error);
            setStatus("error");
        } finally {
            if (status !== "success") {
                setTimeout(() => setStatus("idle"), 3000);
            }
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-700">Full Name</label>
                    <input
                        required
                        name="name"
                        id="name"
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number</label>
                    <input
                        required
                        name="phone"
                        id="phone"
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-slate-700">Service of Interest</label>
                <select
                    name="service"
                    id="service"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white"
                >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Global Sourcing">Global Sourcing</option>
                    <option value="Energy Solutions">Energy Solutions</option>
                    <option value="Data Engineering">Data Engineering</option>
                    <option value="Mechanical Design">Mechanical Design</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
                <input
                    required
                    type="email"
                    name="email"
                    id="email"
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
                <textarea
                    required
                    name="message"
                    id="message"
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                />
            </div>

            <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {status === "loading" ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                ) : status === "success" ? (
                    <><CheckCircle2 className="w-5 h-5" /> Message Sent!</>
                ) : (
                    <><Send className="w-5 h-5" /> Send Message</>
                )}
            </button>

            {status === "success" && (
                <p className="text-green-600 text-sm text-center bg-green-50 py-2 rounded-md">
                    Thank you! We received your message and will contact you soon.
                </p>
            )}
            {status === "error" && (
                <p className="text-red-600 text-sm text-center bg-red-50 py-2 rounded-md">
                    Something went wrong. Please try again later.
                </p>
            )}
        </form>
    );
}
