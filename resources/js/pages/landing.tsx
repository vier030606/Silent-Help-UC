import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';
import { Heart, ShieldCheck, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import FrontendLayout from '@/layouts/frontend-layout';

interface Stats {
    totalRequests: number;
    requestsFulfilled: number;
    activeVolunteers: number;
}

export default function Landing({ stats }: { stats: Stats }) {
    const { auth } = usePage().props as any;
    
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
    };

    const stagger = {
        visible: { transition: { staggerChildren: 0.1 } }
    };

    return (
        <FrontendLayout>
            <Head title="Silent Help UC" />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center justify-center text-center min-h-[90vh]">
                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={stagger}
                    className="container mx-auto px-6 max-w-4xl relative z-10"
                >
                    <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50 border border-border/50 text-sm font-medium mb-8 backdrop-blur-md">
                        <span className="flex h-2 w-2 rounded-full bg-success animate-pulse"></span>
                        A secure space for Universitas Ciputra
                    </motion.div>
                    
                    <motion.h1 
                        variants={fadeIn}
                        className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70"
                    >
                        Everyone Needs <br className="hidden md:block" /> Help Sometimes.
                    </motion.h1>
                    
                    <motion.p 
                        variants={fadeIn}
                        className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        A safe, confidential platform designed exclusively for UC students. Seek assistance or offer your support with absolute dignity and privacy.
                    </motion.p>
                    
                    <motion.div 
                        variants={fadeIn}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link href={register()} className="group relative w-full sm:w-auto px-8 py-4 bg-foreground text-background rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]">
                            <span className="relative z-10">Request Help</span>
                            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                        <Link href={register()} className="w-full sm:w-auto px-8 py-4 bg-background text-foreground border border-border/50 rounded-full font-semibold shadow-sm hover:bg-muted/50 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                            Offer Help
                        </Link>
                    </motion.div>
                </motion.div>
            </section>

            {/* Statistics - Vercel Style Cards */}
            <section className="py-20 border-y border-border/40 bg-muted/20 relative">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { label: 'Total Requests', value: stats.totalRequests, icon: Heart, color: 'text-accent' },
                            { label: 'Requests Fulfilled', value: stats.requestsFulfilled, icon: ShieldCheck, color: 'text-success' },
                            { label: 'Active Volunteers', value: stats.activeVolunteers, icon: Users, color: 'text-foreground' }
                        ].map((stat, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="p-8 rounded-2xl bg-background border border-border/50 shadow-sm flex flex-col items-center text-center group hover:border-border transition-colors relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-muted/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <stat.icon className={`w-6 h-6 mb-4 ${stat.color} opacity-80`} />
                                <div className="text-4xl font-bold tracking-tight mb-2 font-mono">{stat.value}</div>
                                <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-foreground text-background"></div>
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
                
                <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-background tracking-tight">Ready to join the community?</h2>
                    <p className="text-xl text-background/70 mb-10 max-w-2xl mx-auto">
                        Whether you need a helping hand or want to make a difference on campus, Silent Help UC is here for you.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        {auth.user ? (
                            <Link href={dashboard()} className="w-full sm:w-auto px-8 py-4 bg-background text-foreground rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2">
                                Go to Dashboard
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        ) : (
                            <>
                                <Link href={register()} className="w-full sm:w-auto px-8 py-4 bg-background text-foreground rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                                    Create an Account
                                </Link>
                                <Link href={login()} className="w-full sm:w-auto px-8 py-4 bg-foreground border border-background/30 text-background rounded-full font-bold hover:bg-background/10 transition-all">
                                    Log In
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}
