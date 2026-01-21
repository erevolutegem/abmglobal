import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-200 py-16 border-t border-slate-900">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12">
                    <div>
                        <div className="mb-6 brightness-0 invert">
                            <Logo />
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            ABM Global Engineering delivers innovative solutions with unique content strategies and premium products worldwide.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6">Company</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
                            <li><Link href="/resources/case-studies" className="hover:text-primary transition-colors">Case Studies</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6">Contact</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li>Dhaka, Bangladesh</li>
                            <li>info@abmglobal.com</li>
                            <li>+880 1XXX-XXXXXX</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6">Newsletter</h4>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2.5 text-sm w-full focus:ring-1 focus:ring-primary outline-none"
                            />
                            <button className="bg-white text-slate-950 px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors">
                                Go
                            </button>
                        </div>
                    </div>
                </div>
                <div className="border-t border-slate-900 mt-16 pt-8 text-center text-xs text-slate-600">
                    © {new Date().getFullYear()} ABM Global Engineering. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
