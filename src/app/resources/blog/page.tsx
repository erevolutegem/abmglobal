import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function BlogPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-24 pb-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-slate-900">Insights & News</h1>
                    <p className="text-slate-600">Latest updates from ABM Global Engineering.</p>
                    <div className="mt-12 py-12 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-slate-400 italic">Coming Soon.</p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
