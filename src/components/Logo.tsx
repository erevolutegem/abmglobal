import { Globe, Zap } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <div className="relative flex items-center justify-center w-10 h-10 bg-primary rounded-xl text-white shadow-lg shadow-primary/25">
                <Globe className="w-6 h-6 absolute opacity-50" />
                <Zap className="w-5 h-5 relative z-10" />
            </div>
            <div className="flex flex-col leading-none">
                <span className="font-heading font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                    ABM
                </span>
                <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                    Global Engineering
                </span>
            </div>
        </div>
    );
}
