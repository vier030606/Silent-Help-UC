import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';

interface User {
    id: number;
    name: string;
}

interface HelpRequest {
    id: number;
    title: string;
    category: string;
    description: string;
    urgency: string;
    anonymous: boolean;
    status: string;
    created_at: string;
    user: User;
}

export default function MyRequests({ requests }: { requests: HelpRequest[] }) {
    const getUrgencyColor = (urgency: string) => {
        switch (urgency) {
            case 'High': return 'bg-destructive text-destructive-foreground';
            case 'Medium': return 'bg-amber-500 text-white';
            case 'Low': return 'bg-success text-success-foreground';
            default: return 'bg-muted text-muted-foreground';
        }
    };

    return (
        <>
            <Head title="My Requests" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-primary">My Requests</h2>
                        <p className="text-muted-foreground">Manage the help requests you have created.</p>
                    </div>
                    <Link href="/requests/create" className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
                        Request Help
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {requests.map(req => (
                        <div key={req.id} className="flex flex-col p-6 rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                                    {req.category}
                                </span>
                                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${getUrgencyColor(req.urgency)}`}>
                                    {req.urgency}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-primary">{req.title}</h3>
                            <p className="text-muted-foreground text-sm flex-1 mb-4 line-clamp-3">{req.description}</p>
                            
                            <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                                <div className="text-xs font-medium text-muted-foreground">
                                    {req.status === 'pending' && <span className="text-amber-600 font-semibold">Pending Offers</span>}
                                    {req.status === 'completed' && <span className="text-success font-semibold">Completed</span>}
                                    {req.status === 'canceled' && <span className="text-destructive font-semibold">Canceled</span>}
                                </div>
                                <Link href={`/requests/${req.id}`} className="text-accent text-sm font-medium hover:underline">
                                    View Status
                                </Link>
                            </div>
                        </div>
                    ))}
                    
                    {requests.length === 0 && (
                        <div className="col-span-full py-12 text-center text-muted-foreground border border-dashed border-border rounded-xl">
                            You haven't created any requests yet.
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

MyRequests.layout = {
    breadcrumbs: [
        {
            title: 'My Requests',
            href: '/my-requests',
        },
    ],
};
