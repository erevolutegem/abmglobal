import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Cog, Database, Globe, Zap } from "lucide-react";

export default function ServicesPage() {
    const services = [
        { icon: Globe, title: "Global Sourcing", desc: "Connecting you with premium suppliers worldwide." },
        { icon: Zap, title: "Energy Solutions", desc: "Sustainable power and engineering for modern industry." },
        { icon: Database, title: "Data Engineering", desc: "Transforming raw data into actionable business intelligence." },
        { icon: Cog, title: "Mechanical Design", desc: "Precision engineering for complex machinery." },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-24 pb-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-slate-900">Our Services</h1>
                        <p className="text-slate-600 text-lg">Engineering solutions for a connected world.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((s, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                                    <s.icon />
                                </div>
                                <h3 className="text-xl font-bold mb-3 font-heading">{s.title}</h3>
                                <p className="text-slate-500">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
