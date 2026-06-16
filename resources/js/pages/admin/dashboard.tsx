import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { Users, FileText, CheckCircle, Clock } from 'lucide-react';

export default function AdminDashboard() {
    return (
        <>
            <Head title="Admin Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                
                {/* Welcome Card */}
                <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-8 bg-secondary/10">
                    <h2 className="text-2xl font-bold tracking-tight mb-2 text-primary">Admin Overview</h2>
                    <p className="text-muted-foreground">
                        Manage users, moderate requests, and oversee platform activity.
                    </p>
                </div>

                {/* Statistics Placeholder */}
                <h3 className="text-xl font-semibold mt-4 text-secondary">Platform Statistics</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
                        <Users className="w-8 h-8 text-primary mb-2" />
                        <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                        <p className="text-3xl font-bold text-primary">124</p>
                    </div>
                    <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
                        <FileText className="w-8 h-8 text-accent mb-2" />
                        <p className="text-sm font-medium text-muted-foreground">Total Requests</p>
                        <p className="text-3xl font-bold text-primary">89</p>
                    </div>
                    <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
                        <CheckCircle className="w-8 h-8 text-success mb-2" />
                        <p className="text-sm font-medium text-muted-foreground">Completed Requests</p>
                        <p className="text-3xl font-bold text-success">45</p>
                    </div>
                    <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
                        <Clock className="w-8 h-8 text-amber-500 mb-2" />
                        <p className="text-sm font-medium text-muted-foreground">Pending Requests</p>
                        <p className="text-3xl font-bold text-primary">44</p>
                    </div>
                </div>

                {/* Charts Placeholder */}
                <h3 className="text-xl font-semibold mt-4 text-secondary">Analytics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-8 rounded-xl border border-border bg-card shadow-sm h-64 flex items-center justify-center text-muted-foreground">
                        [Requests by Category Chart]
                    </div>
                    <div className="p-8 rounded-xl border border-border bg-card shadow-sm h-64 flex items-center justify-center text-muted-foreground">
                        [Requests by Month Chart]
                    </div>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Admin Dashboard',
            href: dashboard(),
        },
    ],
};
