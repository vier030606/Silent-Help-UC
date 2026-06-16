<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        if ($user->role === 'volunteer') {
            return inertia('volunteer/dashboard', [
                'stats' => [
                    'requestsAvailable' => \App\Models\HelpRequest::where('status', 'pending')->count(),
                ]
            ]);
        } elseif ($user->role === 'admin') {
            return inertia('admin/dashboard');
        }

        return inertia('student/dashboard', [
            'stats' => [
                'requestsSubmitted' => $user->helpRequests()->count(),
                'requestsFulfilled' => $user->helpRequests()->where('status', 'completed')->count(),
            ]
        ]);
    }
}
