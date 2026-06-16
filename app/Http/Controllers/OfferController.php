<?php

namespace App\Http\Controllers;

use App\Models\HelpRequest;
use Illuminate\Http\Request;

class OfferController extends Controller
{
    public function store(Request $request, HelpRequest $helpRequest)
    {
        $validated = $request->validate([
            'message' => 'required|string',
        ]);

        // Ensure user is not offering help to themselves
        if ($helpRequest->user_id === $request->user()->id) {
            abort(403, 'You cannot offer help on your own request.');
        }

        $helpRequest->offers()->create([
            'user_id' => $request->user()->id,
            'message' => $validated['message'],
        ]);

        return back();
    }
}
