import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { ShieldCheck, HeartHandshake, FileText } from 'lucide-react';

interface Stats {
    requestsAvailable: number;
}

export default function VolunteerDashboard({ stats }: { stats: Stats }) {
    return (
        <>
            <Head title="Volunteer Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                
                {/* Welcome Card */}
                <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-8 bg-gradient-to-r from-primary/5 to-transparent">
                    <div className="flex items-center gap-3 mb-2">
                        <ShieldCheck className="text-success w-8 h-8" />
                        <h2 className="text-2xl font-bold tracking-tight text-primary">Volunteer Dashboard</h2>
                    </div>
                    <p className="text-muted-foreground">
                        Thank you for supporting the Universitas Ciputra community. Review available requests and offer your help.
                    </p>
                </div>

                {/* Quick Actions */}
                <h3 className="text-xl font-semibold mt-4 text-secondary">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Link href="/requests" className="group flex flex-col items-center justify-center p-8 rounded-xl border border-border bg-card hover:bg-muted hover:border-accent transition-all">
                        <FileText className="w-10 h-10 mb-4 text-accent group-hover:scale-110 transition-transform" />
                        <span className="font-semibold text-lg text-primary">Browse All Requests</span>
                    </Link>
                    <Link href="/requests" className="group flex flex-col items-center justify-center p-8 rounded-xl border border-border bg-card hover:bg-muted hover:border-success transition-all">
                        <HeartHandshake className="w-10 h-10 mb-4 text-success group-hover:scale-110 transition-transform" />
                        <span className="font-semibold text-lg text-primary">My Active Offers</span>
                    </Link>
                </div>

                {/* Statistics */}
                <h3 className="text-xl font-semibold mt-4 text-secondary">Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                    <div className="p-6 rounded-xl border border-border bg-card shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Requests Available</p>
                            <p className="text-3xl font-bold text-primary">{stats.requestsAvailable}</p>
                        </div>
                        <Link href="/requests" className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
                            View Requests
                        </Link>
                    </div>
                </div>

            </div>
        </>
    );
}

VolunteerDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Volunteer Dashboard',
            href: dashboard(),
        },
    ],
};
