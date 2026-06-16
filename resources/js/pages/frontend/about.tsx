import { Head } from '@inertiajs/react';
import { Heart, Utensils, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import FrontendLayout from '@/layouts/frontend-layout';

export default function About() {
    return (
        <FrontendLayout>
            <Head title="About - Silent Help UC" />
            <section className="py-24 bg-muted/20 min-h-[80vh] flex items-center">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex-1"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
                                Our Mission
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
                                Building a stronger, more supportive campus.
                            </h2>
                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                Silent Help UC was born out of a simple idea: no student should have to struggle alone when there is a community willing to help. We understand that university life can be challenging, both academically and personally.
                            </p>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Our platform bridges the gap between those in need and those who can provide assistance, ensuring every request is handled with the utmost respect and confidentiality.
                            </p>
                        </motion.div>
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="flex-1 w-full aspect-square md:aspect-auto md:h-[500px] bg-gradient-to-tr from-accent/20 to-success/20 rounded-3xl border border-border/50 relative overflow-hidden flex items-center justify-center"
                        >
                            <Heart className="w-32 h-32 text-accent/50 animate-pulse" />
                            <div className="absolute inset-0 bg-background/20 backdrop-blur-3xl"></div>
                            <div className="relative z-10 flex flex-col gap-4 p-8">
                                <div className="bg-background p-4 rounded-xl shadow-lg border border-border/50 flex items-center gap-4 transform -rotate-6 hover:rotate-0 transition-transform">
                                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                                        <Utensils className="w-5 h-5 text-accent" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">Need a meal voucher</div>
                                        <div className="text-xs text-muted-foreground">Fulfilled in 10 mins</div>
                                    </div>
                                </div>
                                <div className="bg-background p-4 rounded-xl shadow-lg border border-border/50 flex items-center gap-4 transform rotate-3 ml-8 hover:rotate-0 transition-transform">
                                    <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                                        <BookOpen className="w-5 h-5 text-success" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">Calculus Textbook</div>
                                        <div className="text-xs text-muted-foreground">Fulfilled by John D.</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}
