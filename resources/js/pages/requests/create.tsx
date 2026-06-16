import { Head, useForm } from '@inertiajs/react';
import { dashboard } from '@/routes';

export default function RequestCreate() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        category: 'Food Assistance',
        description: '',
        urgency: 'Medium',
        anonymous: false,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/requests');
    };

    return (
        <>
            <Head title="Request Help" />
            <div className="flex h-full flex-1 justify-center p-4">
                <div className="w-full max-w-2xl bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                    <div className="p-8 bg-secondary/5 border-b border-border">
                        <h2 className="text-2xl font-bold tracking-tight text-primary">Request Help</h2>
                        <p className="text-muted-foreground mt-1">Submit a request. It will be reviewed by our verified student volunteers.</p>
                    </div>
                    
                    <form onSubmit={submit} className="p-8 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1">Title</label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                                placeholder="E.g., Need meal voucher for today"
                                required
                            />
                            {errors.title && <p className="text-sm text-destructive mt-1">{errors.title}</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-1">Category</label>
                                <select
                                    value={data.category}
                                    onChange={e => setData('category', e.target.value)}
                                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                                >
                                    <option className="bg-background text-foreground" value="Food Assistance">Food Assistance</option>
                                    <option className="bg-background text-foreground" value="Academic Resources">Academic Resources</option>
                                    <option className="bg-background text-foreground" value="Device Borrowing">Device Borrowing</option>
                                    <option className="bg-background text-foreground" value="Transportation">Transportation</option>
                                    <option className="bg-background text-foreground" value="Study Support">Study Support</option>
                                    <option className="bg-background text-foreground" value="Emergency Help">Emergency Help</option>
                                </select>
                                {errors.category && <p className="text-sm text-destructive mt-1">{errors.category}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-foreground mb-1">Urgency Level</label>
                                <select
                                    value={data.urgency}
                                    onChange={e => setData('urgency', e.target.value)}
                                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                                >
                                    <option className="bg-background text-foreground" value="Low">Low</option>
                                    <option className="bg-background text-foreground" value="Medium">Medium</option>
                                    <option className="bg-background text-foreground" value="High">High</option>
                                </select>
                                {errors.urgency && <p className="text-sm text-destructive mt-1">{errors.urgency}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1">Description</label>
                            <textarea
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent min-h-[120px]"
                                placeholder="Describe your situation and what kind of help you need..."
                                required
                            />
                            {errors.description && <p className="text-sm text-destructive mt-1">{errors.description}</p>}
                        </div>

                        <div className="flex items-center space-x-2 bg-secondary/5 p-4 rounded-lg border border-border">
                            <input
                                type="checkbox"
                                id="anonymous"
                                checked={data.anonymous}
                                onChange={e => setData('anonymous', e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent"
                            />
                            <label htmlFor="anonymous" className="text-sm font-medium text-foreground cursor-pointer">
                                Submit Anonymously
                            </label>
                            <span className="text-xs text-muted-foreground ml-2">(Your name will be hidden from the public)</span>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors shadow-md disabled:opacity-50"
                            >
                                {processing ? 'Submitting...' : 'Submit Request'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

RequestCreate.layout = {
    breadcrumbs: [
        {
            title: 'Requests',
            href: '/requests',
        },
        {
            title: 'Create',
            href: '/requests/create',
        },
    ],
};
