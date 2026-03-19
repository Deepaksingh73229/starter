import { Activity, Globe, ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <section className="relative flex flex-col gap-10 bg-neutral-100 dark:bg-neutral-900 px-10 py-20 overflow-hidden rounded-t-4xl">
            {/* Decorative Background "Aura" */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/5 dark:bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="w-full pb-10 flex gap-10 border-b items-center">
                {/* Left Side: The Emotional Impact */}
                <div className="w-full min-w-2xl flex flex-col gap-10">
                    <div className="flex flex-col gap-1">
                        <p className="text-blue-600 dark:text-cyan-400 font-mono text-sm tracking-[0.2em] font-bold uppercase">
                            Locating Specialized Care
                        </p>

                        <div className="flex flex-col text-8xl font-black text-neutral-600 dark:text-neutral-200">
                            <span>Minutes Away</span>
                            <span className="text-neutral-300 dark:text-neutral-100/20">From</span>
                            <span>Healing.</span>
                        </div>
                    </div>

                    <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed">
                        This doesn't just identify anomalies; it bridges the gap between digital diagnosis and <span className="text-slate-900 dark:text-white font-semibold italic">physical care</span> across every corner of India. 🫶
                    </p>
                </div>

                <div className="w-full flex flex-col gap-10">
                    <div className="w-full flex gap-5">

                        <div className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl">
                            <div className="flex justify-between items-start mb-4">
                                <Globe className="h-5 w-5 text-blue-500" />
                                <span className="text-[10px] font-mono text-slate-400">GEOSPATIAL</span>
                            </div>
                            <p className="text-3xl font-bold dark:text-white">500+</p>
                            <p className="text-xs text-slate-500">Verified Clinics Integrated</p>
                        </div>

                        <div className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl">
                            <div className="flex justify-between items-start mb-4">
                                <Activity className="h-5 w-5 text-emerald-500" />
                                <span className="text-[10px] font-mono text-slate-400">LATENCY</span>
                            </div>
                            <p className="text-3xl font-bold dark:text-white">~1.2s</p>
                            <p className="text-xs text-slate-500">Average Routing Speed</p>
                        </div>
                    </div>

                    {/* Action Card */}
                    <div className="group bg-blue-600 dark:bg-cyan-500 p-8 rounded-4xl text-neutral-200 dark:text-neutral-800 flex justify-between items-center transition-all hover:scale-[1.02] cursor-pointer shadow-xl">
                        <div className="flex flex-col">
                            <p className="text-2xl font-bold">Find a Clinic Now</p>
                            <p className="text-sm opacity-90">Use your current location to route.</p>
                        </div>

                        <div className="bg-white/20 p-4 rounded-full group-hover:bg-white/30 transition-colors">
                            <ArrowUpRight className="h-6 w-6" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Subtle Copyright Line */}
            <div className="flex justify-between text-xs font-mono tracking-widest text-neutral-400 dark:text-neutral-600 uppercase">
                <p>© 2026 Infosys Springboard 6.0</p>
                <div className="flex gap-10">
                    <span className="hover:text-blue-500 cursor-pointer">Privacy</span>
                    <span className="hover:text-blue-500 cursor-pointer">Developer Profile</span>
                </div>
            </div>
        </section>
    );
}