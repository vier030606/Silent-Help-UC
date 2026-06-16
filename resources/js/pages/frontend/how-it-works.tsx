import { Head } from '@inertiajs/react';
import { PlusCircle, Users, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import FrontendLayout from '@/layouts/frontend-layout';

export default function HowItWorks() {
    return (
        <FrontendLayout>
            <Head title="How It Works - Silent Help UC" />
            <section className="py-24 relative min-h-[80vh] flex flex-col justify-center">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">How It Works</h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">Getting help or supporting others is as simple as 1-2-3.</p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-12 relative">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-border z-0"></div>

                        {[
                            { step: "01", title: "Submit a Request", desc: "Post what you need help with. You can choose to remain completely anonymous.", icon: PlusCircle, color: "text-blue-500" },
                            { step: "02", title: "Receive Offers", desc: "Verified student volunteers will see your request and offer their assistance.", icon: Users, color: "text-accent" },
                            { step: "03", title: "Connect & Resolve", desc: "Chat securely with your helper, coordinate the details, and mark it as complete.", icon: MessageCircle, color: "text-success" }
                        ].map((item, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.2 }}
                                className="relative z-10 flex flex-col items-center text-center"
                            >
                                <div className="w-24 h-24 rounded-full bg-background border-4 border-background shadow-xl flex items-center justify-center mb-6 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-muted/50 group-hover:bg-muted transition-colors"></div>
                                    <item.icon className={`w-10 h-10 ${item.color} relative z-10`} />
                                </div>
                                <div className="text-sm font-bold text-muted-foreground mb-2">{item.step}</div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}
