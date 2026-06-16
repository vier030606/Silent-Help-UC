import { Head, useForm, usePage, router } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { OfferChatModal } from '@/components/OfferChatModal';

export default function RequestShow({ helpRequest }: { helpRequest: any }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        message: '',
    });

    const submitOffer = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/requests/${helpRequest.id}/offers`, {
            onSuccess: () => {
                setData('message', '');
                alert('Offer submitted successfully!');
            }
        });
    };

    return (
        <>
            <Head title={helpRequest.title} />
            <div className="flex h-full flex-1 flex-col lg:flex-row gap-6 p-4">
                
                {/* Left Column - Request Details */}
                <div className="flex-1 space-y-6">
                    <div className="p-8 rounded-xl border border-border bg-card shadow-sm">
                        <div className="flex flex-wrap gap-2 mb-6">
                            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                                {helpRequest.category}
                            </span>
                            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                helpRequest.urgency === 'High' ? 'bg-destructive text-destructive-foreground' : 
                                helpRequest.urgency === 'Medium' ? 'bg-amber-500 text-white' : 
                                'bg-success text-success-foreground'
                            }`}>
                                {helpRequest.urgency} Urgency
                            </span>
                            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border">
                                {helpRequest.status}
                            </span>
                        </div>

                        <h1 className="text-3xl font-extrabold text-primary mb-4">{helpRequest.title}</h1>
                        
                        <div className="flex items-center text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
                            <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold mr-3">
                                {helpRequest.anonymous ? 'A' : helpRequest.user.name.charAt(0)}
                            </div>
                            <div>
                                <p className="font-medium text-foreground">{helpRequest.anonymous ? 'Anonymous Student' : helpRequest.user.name}</p>
                                <p>Posted on {new Date(helpRequest.created_at).toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div className="prose prose-slate max-w-none text-foreground/90">
                            <h3 className="text-lg font-semibold mb-2">Description</h3>
                            <p className="whitespace-pre-wrap">{helpRequest.description}</p>
                        </div>
                        
                        {/* Request Creator Actions */}
                        {auth.user.id === helpRequest.user_id && helpRequest.status === 'pending' && (
                            <div className="mt-8 pt-8 border-t border-border flex gap-4">
                                <button
                                    onClick={() => router.put(`/requests/${helpRequest.id}/status`, { status: 'completed' })}
                                    className="px-6 py-2 bg-success text-success-foreground rounded-md font-medium hover:bg-success/90 transition-colors shadow-sm"
                                >
                                    Mark as Completed
                                </button>
                                <button
                                    onClick={() => router.put(`/requests/${helpRequest.id}/status`, { status: 'canceled' })}
                                    className="px-6 py-2 bg-destructive text-destructive-foreground rounded-md font-medium hover:bg-destructive/90 transition-colors shadow-sm"
                                >
                                    Cancel Request
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column - Offers/Actions */}
                <div className="w-full lg:w-96 space-y-6">
                    {/* Offer Form (For anyone except the requester) */}
                    {auth.user.id !== helpRequest.user_id && helpRequest.status === 'pending' && (
                        <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
                            <h3 className="text-lg font-bold mb-4 text-primary">Offer Support</h3>
                            <form onSubmit={submitOffer} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Message</label>
                                    <textarea
                                        value={data.message}
                                        onChange={e => setData('message', e.target.value)}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm min-h-[100px]"
                                        placeholder="Let the student know how you can help..."
                                        required
                                    />
                                    {errors.message && <p className="text-sm text-destructive mt-1">{errors.message}</p>}
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full px-4 py-2 bg-accent text-accent-foreground rounded-md font-medium hover:bg-accent/90 transition-colors shadow-sm"
                                >
                                    Submit Offer
                                </button>
                            </form>
                        </div>
                    )}

                    {/* Existing Offers */}
                    <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
                        <h3 className="text-lg font-bold mb-4 text-primary">Support Offers ({helpRequest.offers?.length || 0})</h3>
                        {helpRequest.offers?.length > 0 ? (
                            <div className="space-y-4">
                                {helpRequest.offers.map((offer: any) => (
                                    <div key={offer.id} className="p-4 rounded-lg bg-muted/50 border border-border">
                                        <p className="text-sm font-medium mb-2">{offer.user.name}</p>
                                        <p className="text-sm text-muted-foreground mb-3">{offer.message}</p>
                                        {(auth.user.id === helpRequest.user_id || auth.user.id === offer.user_id) && (
                                            <OfferChatModal 
                                                offerId={offer.id} 
                                                currentUser={{ id: auth.user.id, name: auth.user.name }} 
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground italic">No offers yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

RequestShow.layout = {
    breadcrumbs: [
        {
            title: 'Requests',
            href: '/requests',
        },
        {
            title: 'Details',
            href: '#',
        },
    ],
};
