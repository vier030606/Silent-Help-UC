import { Head } from '@inertiajs/react';
import { Heart, Utensils, BookOpen, Laptop, Car, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import FrontendLayout from '@/layouts/frontend-layout';

export default function Categories() {
    const categories = [
        { name: 'Food Assistance', icon: Utensils, desc: 'Meal vouchers & groceries' },
        { name: 'Academic Resources', icon: BookOpen, desc: 'Textbooks & supplies' },
        { name: 'Device Borrowing', icon: Laptop, desc: 'Laptops & tablets' },
        { name: 'Transportation', icon: Car, desc: 'Rides & gas' },
        { name: 'Study Support', icon: GraduationCap, desc: 'Mentoring & tutoring' },
        { name: 'Emergency Help', icon: Heart, desc: 'Urgent needs' },
    ];

    return (
        <FrontendLayout>
            <Head title="Categories - Silent Help UC" />
            <section className="py-24 relative min-h-[80vh] flex flex-col justify-center">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Support Categories</h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">We provide a wide range of support options tailored specifically for the needs of university students.</p>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {categories.map((cat, i) => (
                            <motion.div 
                                key={i} 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: i * 0.05 }}
                                whileHover={{ y: -4 }}
                                className="p-6 rounded-2xl bg-background border border-border/40 shadow-sm hover:shadow-md transition-all group cursor-default"
                            >
                                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                                    <cat.icon className="w-6 h-6 text-foreground group-hover:text-accent transition-colors" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2 tracking-tight">{cat.name}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{cat.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}
