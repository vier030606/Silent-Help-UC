import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { PlusCircle, HandHeart, ListCollapse } from 'lucide-react';
import { motion } from 'framer-motion';

interface Stats {
    requestsSubmitted: number;
    requestsFulfilled: number;
}

export default function StudentDashboard({ stats }: { stats: Stats }) {
    return (
        <>
            <Head title="Student Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                
                {/* Welcome Card */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-8"
                >
                    <h2 className="text-2xl font-bold tracking-tight mb-2 text-primary">Welcome to Silent Help UC</h2>
                    <p className="text-muted-foreground">
                        Your confidential space to seek or offer support within the Universitas Ciputra community.
                    </p>
                </motion.div>

                {/* Quick Actions */}
                <motion.h3 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl font-semibold mt-4 text-secondary"
                >
                    Quick Actions
                </motion.h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} whileHover={{ y: -5 }}>
                        <Link href="/requests/create" className="group flex flex-col items-center justify-center p-8 rounded-xl border border-border bg-card hover:bg-muted hover:border-accent transition-all h-full">
                            <PlusCircle className="w-10 h-10 mb-4 text-accent group-hover:scale-110 transition-transform" />
                            <span className="font-semibold text-lg text-primary">Request Help</span>
                        </Link>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} whileHover={{ y: -5 }}>
                        <Link href="/requests" className="group flex flex-col items-center justify-center p-8 rounded-xl border border-border bg-card hover:bg-muted hover:border-success transition-all h-full">
                            <HandHeart className="w-10 h-10 mb-4 text-success group-hover:scale-110 transition-transform" />
                            <span className="font-semibold text-lg text-primary">Offer Help</span>
                        </Link>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} whileHover={{ y: -5 }}>
                        <Link href="/requests" className="group flex flex-col items-center justify-center p-8 rounded-xl border border-border bg-card hover:bg-muted hover:border-primary transition-all h-full">
                            <ListCollapse className="w-10 h-10 mb-4 text-primary group-hover:scale-110 transition-transform" />
                            <span className="font-semibold text-lg text-primary">Community Requests</span>
                        </Link>
                    </motion.div>
                </div>

                {/* Statistics */}
                <motion.h3 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-xl font-semibold mt-4 text-secondary"
                >
                    Your Activity
                </motion.h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 }}
                        className="p-6 rounded-xl border border-border bg-card shadow-sm flex items-center justify-between"
                    >
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Requests Submitted</p>
                            <p className="text-3xl font-bold text-primary">{stats.requestsSubmitted}</p>
                        </div>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 }}
                        className="p-6 rounded-xl border border-border bg-card shadow-sm flex items-center justify-between"
                    >
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Requests Fulfilled</p>
                            <p className="text-3xl font-bold text-success">{stats.requestsFulfilled}</p>
                        </div>
                    </motion.div>
                </div>

            </div>
        </>
    );
}

StudentDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
