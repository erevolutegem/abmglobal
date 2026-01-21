import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Zap, Cog, FlaskConical } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PRODUCTS } from "@/lib/product-data";
import { TESTIMONIALS } from "@/lib/testimonial-data";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-slate-50 dark:bg-slate-950">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Text Content */}
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Global Engineering Solutions
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold font-heading tracking-tight mb-6 text-slate-900 dark:text-white">
                  Engineering <span className="text-primary">Excellence</span> for Global Business
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed max-w-2xl">
                  ABM Global Engineering delivers world-class strategies and premium industrial products. We specialize in Mechanical, Electrical, and Chemical solutions to power your success.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:-translate-y-1 transition-all flex items-center gap-2">
                    Get Started <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link href="/services" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                    Our Services
                  </Link>
                </div>
              </div>

              {/* Image Grid */}
              <div className="relative h-[600px] hidden lg:block">
                <div className="absolute top-0 right-0 w-2/3 h-2/3 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900 z-10 transform hover:scale-105 transition-transform duration-500">
                  <Image
                    src="/images/electrical.png"
                    alt="Electrical Engineering"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <p className="text-white font-bold text-lg flex items-center gap-2"><Zap className="w-5 h-5 text-yellow-400" /> Electrical Systems</p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 w-3/5 h-3/5 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900 z-20 transform hover:scale-105 transition-transform duration-500">
                  <Image
                    src="/images/mechanical.png"
                    alt="Mechanical Engineering"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <p className="text-white font-bold text-lg flex items-center gap-2"><Cog className="w-5 h-5 text-slate-300" /> Mechanical Power</p>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/4 w-1/2 h-1/2 rounded-2xl overflow-hidden shadow-xl border-4 border-white dark:border-slate-900 z-0 opacity-80 transform -translate-y-1/2">
                  <Image
                    src="/images/chemical.png"
                    alt="Chemical Engineering"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <p className="text-white font-bold text-lg flex items-center gap-2"><FlaskConical className="w-5 h-5 text-teal-300" /> Chemical Processing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SUMMARY */}
        <section className="py-20 bg-white dark:bg-slate-950">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2670&auto=format&fit=crop"
                  alt="Engineering Team"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
              </div>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary text-sm font-semibold mb-6">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  Who We Are
                </div>
                <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-slate-900 dark:text-white">
                  Decades of <span className="text-primary">Innovation</span> & Trust
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  ABM Global Engineering is a premier provider of industrial solutions in Bangladesh. We combine local expertise with global standards to drive efficiency and innovation.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Certified Engineering Professionals",
                    "24/7 Technical Support",
                    "Global Supply Chain Network"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/about" className="text-primary font-bold hover:gap-2 transition-all flex items-center gap-1">
                  Read More About Us <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION (Simplified) */}
        <section className="py-20 bg-slate-50 dark:bg-slate-900">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Global Reach", desc: "Sourcing capabilities across 3 continents." },
                { title: "Premium Quality", desc: "ISO certified engineering standards." },
                { title: "24/7 Support", desc: "Dedicated technical assistance anytime." }
              ].map((f, i) => (
                <div key={i} className="flex gap-4 items-start p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">{f.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCTS SECTION - Categorized */}
        <section id="products" className="py-24 bg-slate-50 dark:bg-slate-950">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-bold font-heading mb-4 text-slate-900 dark:text-white">Our Product Categories</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg">Comprehensive engineering solutions divided into specialized sectors.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Mechanical Column */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all group">
                <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <Cog className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-6 font-heading text-slate-900 dark:text-white">Mechanical</h3>
                <ul className="space-y-4">
                  {PRODUCTS.filter(p => p.category === "Mechanical").map((product) => (
                    <li key={product.id}>
                      <Link href={`/products/${product.slug}`} className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors group/item">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover/item:scale-150 transition-transform"></span>
                        {product.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/services" className="inline-block mt-8 text-blue-600 dark:text-blue-400 font-semibold hover:gap-2 transition-all flex items-center gap-1">
                  View Catalog <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Electrical Column */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:border-amber-500/50 transition-all group">
                <div className="w-14 h-14 bg-amber-50 dark:bg-amber-900/20 rounded-2xl flex items-center justify-center mb-6 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-6 font-heading text-slate-900 dark:text-white">Electrical</h3>
                <ul className="space-y-4">
                  {PRODUCTS.filter(p => p.category === "Electrical").map((product) => (
                    <li key={product.id}>
                      <Link href={`/products/${product.slug}`} className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors group/item">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 group-hover/item:scale-150 transition-transform"></span>
                        {product.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/services" className="inline-block mt-8 text-amber-600 dark:text-amber-400 font-semibold hover:gap-2 transition-all flex items-center gap-1">
                  View Catalog <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Chemical Column */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:border-teal-500/50 transition-all group">
                <div className="w-14 h-14 bg-teal-50 dark:bg-teal-900/20 rounded-2xl flex items-center justify-center mb-6 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
                  <FlaskConical className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-6 font-heading text-slate-900 dark:text-white">Chemical</h3>
                <ul className="space-y-4">
                  {PRODUCTS.filter(p => p.category === "Chemical").map((product) => (
                    <li key={product.id}>
                      <Link href={`/products/${product.slug}`} className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors group/item">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 group-hover/item:scale-150 transition-transform"></span>
                        {product.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/services" className="inline-block mt-8 text-teal-600 dark:text-teal-400 font-semibold hover:gap-2 transition-all flex items-center gap-1">
                  View Catalog <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-8">Ready to Engineer the Future?</h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Connect with our expert team to discuss your project requirements and get a custom quote.
            </p>
            <Link href="/contact" className="inline-flex bg-primary text-primary-foreground px-10 py-5 rounded-full text-xl font-bold hover:shadow-2xl hover:-translate-y-1 transition-all">
              Request a Consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
