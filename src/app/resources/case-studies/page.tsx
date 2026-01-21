import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function CaseStudiesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-24 pb-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-slate-900">Case Studies</h1>
                    <p className="text-slate-600">Explore how we've helped global businesses satisfy their engineering needs.</p>
                    <div className="mt-12 py-12 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-slate-400 italic">No case studies available yet.</p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
