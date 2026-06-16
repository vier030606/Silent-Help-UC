import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { useState } from 'react';
import { Search } from 'lucide-react';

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

export default function RequestIndex({ requests }: { requests: HelpRequest[] }) {
    const { auth } = usePage().props as any;
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');

    const getUrgencyColor = (urgency: string) => {
        switch (urgency) {
            case 'High': return 'bg-destructive text-destructive-foreground';
            case 'Medium': return 'bg-amber-500 text-white';
            case 'Low': return 'bg-success text-success-foreground';
            default: return 'bg-muted text-muted-foreground';
        }
    };

    const filteredRequests = requests.filter(req => {
        const matchesSearch = req.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              req.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory ? req.category === selectedCategory : true;
        return matchesSearch && matchesCategory;
    });

    return (
        <>
            <Head title="Community Requests" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-primary">Community Requests</h2>
                        <p className="text-muted-foreground">Browse and offer support to students in need.</p>
                    </div>
                    <Link href="/requests/create" className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
                        Request Help
                    </Link>
                </div>

                {/* Filters Placeholder */}
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input 
                            type="text" 
                            placeholder="Search requests..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" 
                        />
                    </div>
                    <div className="flex gap-4">
                        <select 
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                            <option className="bg-background text-foreground" value="">All Categories</option>
                            <option className="bg-background text-foreground" value="Food Assistance">Food Assistance</option>
                            <option className="bg-background text-foreground" value="Academic Resources">Academic Resources</option>
                            <option className="bg-background text-foreground" value="Device Borrowing">Device Borrowing</option>
                            <option className="bg-background text-foreground" value="Transportation">Transportation</option>
                            <option className="bg-background text-foreground" value="Study Support">Study Support</option>
                            <option className="bg-background text-foreground" value="Emergency Help">Emergency Help</option>
                        </select>
                        <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap">
                            Search
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRequests.map(req => {
                        const isOwnRequest = auth.user && req.user.id === auth.user.id;
                        return (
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
                                <div className="text-xs text-muted-foreground flex items-center gap-2">
                                    {isOwnRequest ? (
                                        <span className="bg-primary/10 text-primary font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">Your Request</span>
                                    ) : (
                                        <span>{req.anonymous ? 'Anonymous Student' : req.user.name} &bull; {new Date(req.created_at).toLocaleDateString()}</span>
                                    )}
                                </div>
                                <Link href={`/requests/${req.id}`} className="text-accent text-sm font-medium hover:underline">
                                    {isOwnRequest ? 'View Status' : 'Offer Help'}
                                </Link>
                            </div>
                        </div>
                    );
                })}
                    
                    {filteredRequests.length === 0 && (
                        <div className="col-span-full py-12 text-center text-muted-foreground border border-dashed border-border rounded-xl">
                            No requests found. The community is doing great!
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

RequestIndex.layout = {
    breadcrumbs: [
        {
            title: 'Requests',
            href: '/requests',
        },
    ],
};
