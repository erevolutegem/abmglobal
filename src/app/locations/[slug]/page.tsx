import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Star } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getPSEOData, getAllPSEOPages } from "@/lib/pseo-data";
import { Metadata } from "next";

interface Props {
    params: Promise<{ slug: string }>;
}

// 1. Generate Metadata for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const data = getPSEOData(slug);
    if (!data) return {};

    return {
        title: `Best ${data.service} in ${data.location} | ABM Global Engineering`,
        description: `Looking for top-rated ${data.service} in ${data.location}? ABM Global Engineering provides certified, premium industrial solutions. Get a free quote today!`,
    };
}

// 2. Generate Static Params for Build Time (SSG)
export async function generateStaticParams() {
    const pages = getAllPSEOPages();
    return pages.map((page) => ({
        slug: page.slug,
    }));
}

// 3. The Dynamic Page Component
export default async function PSEOPage({ params }: Props) {
    const { slug } = await params;
    console.log(`[PSEO DEBUG] Page requested with slug: "${slug}"`);
    const data = getPSEOData(slug);

    if (!data) {
        console.error(`[PSEO ERROR] No data found for slug: "${slug}"`);
        console.log(`[PSEO INFO] Available slugs example: ${getAllPSEOPages().slice(0, 3).map(p => p.slug).join(", ")}`);
        notFound();
    } else {
        console.log(`[PSEO SUCCESS] Data found for service: ${data.service}, location: ${data.location}`);
    }

    const { service, location } = data;

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-24">
                {/* HERO */}
                <section className="bg-slate-50 dark:bg-slate-950 py-20 px-4 text-center border-b border-slate-200 dark:border-slate-800">
                    <div className="container mx-auto max-w-4xl">
                        <div className="inline-flex items-center gap-2 mb-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full px-4 py-1.5 shadow-sm text-sm font-medium text-slate-600 dark:text-slate-400">
                            <MapPin className="w-4 h-4 text-primary" />
                            Served in {location}, Bangladesh
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-slate-900 dark:text-white">
                            Premium <span className="text-primary">{service}</span> Services in {location}
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                            Looking for reliable {service} in {location}? ABM Global Engineering delivers ISO-certified industrial solutions tailored for your business needs.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link href="/contact" className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-bold hover:shadow-lg hover:-translate-y-1 transition-all flex items-center gap-2">
                                Get a Quote <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* CONTENT & BENEFITS */}
                <section className="py-20 bg-white dark:bg-slate-950">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl font-bold mb-6 font-heading text-slate-900 dark:text-white">Why Choose ABM for {service}?</h2>
                                <p className="text-slate-600 dark:text-slate-300 mb-6">
                                    We understand the unique challenges of industries in **{location}**. Our team of engineers brings global expertise with local accessibility to ensure your systems run efficiently.
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        `Certified experts for ${service}`,
                                        "24/7 Emergency Support",
                                        "Genuine Parts & Warranty",
                                        "Cost-effective solutions"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                                            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {/* Dynamic "Card" Visual */}
                            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 text-center">
                                <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                                <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">#1 Rated in {location}</h3>
                                <p className="text-slate-500 mb-6">Trusted by businesses across {location} for top-tier {service}.</p>
                                <div className="inline-block bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm">
                                    <p className="font-bold text-lg text-primary">100+ Projects Completed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* LEAD FORM CTA */}
                <section className="py-24 bg-primary/5 dark:bg-primary/10">
                    <div className="container mx-auto px-4 text-center max-w-3xl">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading text-slate-900 dark:text-white"> Need {service} in {location}?</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
                            Don't settle for less. Get premium engineering support from ABM Global Engineering today.
                        </p>
                        <Link href={`/contact?service=${encodeURIComponent(service)}`} className="inline-flex bg-primary text-primary-foreground px-10 py-4 rounded-full text-lg font-bold hover:shadow-xl transition-all">
                            Contact Us Now
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
