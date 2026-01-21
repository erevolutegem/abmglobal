import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CheckCircle2, Globe, Users, Award, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { TESTIMONIALS } from "@/lib/testimonial-data";

export const metadata: Metadata = {
    title: "About Us | ABM Global Engineering",
    description: "Learn about ABM Global Engineering, our mission to provide certified industrial solutions, and our commitment to excellence in Bangladesh and beyond.",
};

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-24">
                {/* HERO SECTION */}
                <section className="bg-slate-50 dark:bg-slate-950 py-20 px-4 text-center border-b border-slate-200 dark:border-slate-800">
                    <div className="container mx-auto max-w-4xl">
                        <div className="inline-flex items-center gap-2 mb-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full px-4 py-1.5 shadow-sm text-sm font-medium text-slate-600 dark:text-slate-400">
                            <Users className="w-4 h-4 text-primary" />
                            Who We Are
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-slate-900 dark:text-white">
                            Engineering Excellence for a <span className="text-primary">Global Future</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
                            ABM Global Engineering is a premier provider of industrial solutions in Bangladesh. We combine local expertise with global standards to drive efficiency and innovation.
                        </p>
                    </div>
                </section>

                {/* MISSION & VISION */}
                <section className="py-20 bg-white dark:bg-slate-950">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid md:grid-cols-2 gap-12">
                            {/* Mission */}
                            <div className="bg-slate-50 dark:bg-slate-900 p-10 rounded-3xl border border-slate-100 dark:border-slate-800">
                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                                    <Globe className="w-6 h-6 text-primary" />
                                </div>
                                <h2 className="text-3xl font-bold mb-4 font-heading text-slate-900 dark:text-white">Our Mission</h2>
                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                                    To empower industries with reliable, high-performance engineering solutions that minimize downtime and maximize productivity. We strive to be the trusted partner for businesses seeking sustainable and efficient growth.
                                </p>
                            </div>

                            {/* Vision */}
                            <div className="bg-slate-50 dark:bg-slate-900 p-10 rounded-3xl border border-slate-100 dark:border-slate-800">
                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                                    <Award className="w-6 h-6 text-primary" />
                                </div>
                                <h2 className="text-3xl font-bold mb-4 font-heading text-slate-900 dark:text-white">Our Vision</h2>
                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                                    To become the leading engineering consultancy in South Asia, recognized for our commitment to quality, safety, and technological advancement in the industrial sector.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* WHY CHOOSE US / STATS */}
                <section className="py-20 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading text-slate-900 dark:text-white">
                                    Building Trust Through Performance
                                </h2>
                                <p className="text-slate-600 dark:text-slate-300 mb-8 text-lg">
                                    Since our inception, we have been dedicated to solving complex engineering challenges. Our team of certified professionals brings decades of combined experience to every project.
                                </p>

                                <div className="grid grid-cols-2 gap-6 mb-8">
                                    <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                                        <p className="text-4xl font-bold text-primary mb-1">100+</p>
                                        <p className="text-sm text-slate-500 font-medium">Projects Completed</p>
                                    </div>
                                    <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                                        <p className="text-4xl font-bold text-primary mb-1">98%</p>
                                        <p className="text-sm text-slate-500 font-medium">Client Satisfaction</p>
                                    </div>
                                    <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                                        <p className="text-4xl font-bold text-primary mb-1">24/7</p>
                                        <p className="text-sm text-slate-500 font-medium">Support Availablity</p>
                                    </div>
                                    <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                                        <p className="text-4xl font-bold text-primary mb-1">15+</p>
                                        <p className="text-sm text-slate-500 font-medium">Districts Served</p>
                                    </div>
                                </div>
                            </div>

                            <div className="relative">
                                <div className="aspect-square bg-gradient-to-tr from-primary/20 to-blue-500/20 rounded-full blur-3xl absolute inset-0 transform scale-75"></div>
                                <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-xl relative z-10">
                                    <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Our Core Values</h3>
                                    <ul className="space-y-4">
                                        {[
                                            { title: "Integrity", desc: "Honest and transparent communication in every interaction." },
                                            { title: "Quality", desc: "Uncompromising standards in materials and workmanship." },
                                            { title: "Innovation", desc: "Adopting the latest technologies for better solutions." },
                                            { title: "Safety", desc: "Prioritizing the well-being of our team and clients." }
                                        ].map((item, i) => (
                                            <li key={i} className="flex gap-4">
                                                <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                                                <div>
                                                    <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                                                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* TESTIMONIALS (Full) */}
                <section className="py-20 bg-slate-50 dark:bg-slate-900">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold mb-4 font-heading text-slate-900 dark:text-white">What Our Clients Say</h2>
                            <p className="text-slate-600 dark:text-slate-300 text-lg">Read success stories from businesses we've helped empower.</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8">
                            {TESTIMONIALS.map((testimonial) => (
                                <div key={testimonial.id} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex gap-6">
                                    <div className="shrink-0 text-primary opacity-30">
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.01697 21L5.01697 18C5.01697 16.8954 5.9124 16 7.01697 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H6.01697C5.46468 8 5.01697 8.44772 5.01697 9V11C5.01697 11.5523 4.56925 12 4.01697 12H3.01697V5H13.017V15C13.017 18.3137 10.3307 21 7.01697 21H5.01697Z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-slate-600 dark:text-slate-300 italic mb-4 leading-relaxed">"{testimonial.content}"</p>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white">{testimonial.name}</h4>
                                            <p className="text-sm text-slate-500">{testimonial.role}, {testimonial.company}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-24 bg-white dark:bg-slate-950">
                    <div className="container mx-auto px-4 text-center max-w-3xl">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading text-slate-900 dark:text-white">Ready to Work With Us?</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
                            Let's discuss how ABM Global Engineering can support your next project.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link href="/contact" className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-bold hover:shadow-lg hover:-translate-y-1 transition-all flex items-center gap-2">
                                Get in Touch <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link href="/services" className="font-medium text-slate-600 dark:text-slate-400 px-8 py-4 hover:text-primary transition-colors flex items-center gap-2">
                                View Services
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
