import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getProductBySlug, getAllProducts } from "@/lib/product-data";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Factory } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);
    if (!product) return {};

    return {
        title: `${product.title} | ABM Global Engineering`,
        description: product.description,
    };
}

export async function generateStaticParams() {
    const products = getAllProducts();
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const Icon = product.icon;

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-24">
                {/* HERO */}
                <section className="bg-slate-900 text-white py-20 px-4 border-b border-slate-800">
                    <div className="container mx-auto max-w-4xl text-center">
                        <div className="inline-flex items-center gap-2 mb-6 bg-slate-800 border border-slate-700 rounded-full px-4 py-1.5 shadow-sm text-sm font-medium text-slate-300">
                            <Factory className="w-4 h-4 text-primary" />
                            {product.category} Solutions
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                            {product.title}
                        </h1>
                        <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
                            {product.description}
                        </p>
                        <Link
                            href={`/contact?service=${encodeURIComponent(product.title)}`}
                            className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-bold hover:shadow-lg hover:-translate-y-1 transition-all inline-flex items-center gap-2"
                        >
                            Get a Quote for {product.title} <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </section>

                {/* DETAILS */}
                <section className="py-20 bg-white dark:bg-slate-950">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <div className="grid md:grid-cols-2 gap-12 items-start">
                            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800">
                                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                                    <Icon className="w-8 h-8" />
                                </div>
                                <h2 className="text-2xl font-bold mb-4 font-heading text-slate-900 dark:text-white">Key Features</h2>
                                <ul className="space-y-4">
                                    {product.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold mb-6 font-heading text-slate-900 dark:text-white">Why Choose Our {product.title}?</h3>
                                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                                    ABM Global Engineering ensures that every unit of <strong>{product.title}</strong> meets rigorous quality standards.
                                    Whether you are in the textile, pharmaceutical, or power generation sector, our {product.category.toLowerCase()} solutions are engineered for longevity and performance.
                                </p>
                                <p className="text-slate-600 dark:text-slate-300 mb-8">
                                    We provide full installation support, maintenance services, and genuine spare parts availability to keep your operations running smoothy.
                                </p>
                                <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800">
                                    <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-2">Technical Support</h4>
                                    <p className="text-sm text-blue-700 dark:text-blue-200">
                                        Need technical specifications or a datasheet? Contact our engineering team directly for detailed documentation.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
