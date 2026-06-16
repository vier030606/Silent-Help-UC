<?php

namespace App\Http\Controllers;

use App\Models\HelpRequest;
use Illuminate\Http\Request;

class HelpRequestController extends Controller
{
    public function index(Request $request)
    {
        $requests = HelpRequest::with('user')
            ->where('status', 'pending')
            ->latest()
            ->get();
        return inertia('requests/index', ['requests' => $requests]);
    }

    public function create()
    {
        return inertia('requests/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string',
            'description' => 'required|string',
            'urgency' => 'required|in:Low,Medium,High',
            'anonymous' => 'boolean',
        ]);

        $request->user()->helpRequests()->create($validated);

        return redirect()->route('dashboard');
    }

    public function show(HelpRequest $helpRequest)
    {
        $helpRequest->load('user', 'offers.user');
        return inertia('requests/show', ['helpRequest' => $helpRequest]);
    }

    public function myRequests(Request $request)
    {
        $requests = HelpRequest::with('user')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();
        return inertia('requests/my-requests', ['requests' => $requests]);
    }

    public function myOffers(Request $request)
    {
        // Get help requests where the user has an offer
        $requests = HelpRequest::with('user')
            ->whereHas('offers', function($query) use ($request) {
                $query->where('user_id', $request->user()->id);
            })
            ->latest()
            ->get();
        return inertia('requests/my-offers', ['requests' => $requests]);
    }

    public function updateStatus(Request $request, HelpRequest $helpRequest)
    {
        if ($helpRequest->user_id !== $request->user()->id) {
            abort(403, 'Unauthorized action.');
        }

        $validated = $request->validate([
            'status' => 'required|in:completed,canceled'
        ]);

        $helpRequest->update(['status' => $validated['status']]);

        return back();
    }
}
