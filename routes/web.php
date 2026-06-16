<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HelpRequestController;
use App\Http\Controllers\OfferController;
use App\Http\Controllers\Auth\GoogleController;

Route::get('/auth/google', [GoogleController::class, 'redirect'])->name('google.login');
Route::get('/auth/google/callback', [GoogleController::class, 'callback']);

Route::get('/', function () {
    return inertia('landing', [
        'stats' => [
            'totalRequests' => \App\Models\HelpRequest::count(),
            'requestsFulfilled' => \App\Models\HelpRequest::where('status', 'completed')->count(),
            'activeVolunteers' => \App\Models\User::count(), // Just changed to users count as volunteers removed
        ]
    ]);
})->name('home');

Route::get('/about', function () {
    return inertia('frontend/about');
})->name('about');

Route::get('/how-it-works', function () {
    return inertia('frontend/how-it-works');
})->name('how-it-works');

Route::get('/categories', function () {
    return inertia('frontend/categories');
})->name('categories');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    Route::resource('requests', HelpRequestController::class)->parameters([
        'requests' => 'helpRequest'
    ]);
    Route::put('requests/{helpRequest}/status', [HelpRequestController::class, 'updateStatus'])->name('requests.update-status');
    Route::get('my-requests', [HelpRequestController::class, 'myRequests'])->name('my-requests');
    Route::get('my-offers', [HelpRequestController::class, 'myOffers'])->name('my-offers');
    Route::post('requests/{helpRequest}/offers', [OfferController::class, 'store'])->name('offers.store');
    
    // Chat Routes
    Route::get('/offers/{offer}/chat', [\App\Http\Controllers\ChatController::class, 'getConversation'])->name('chat.conversation');
    Route::post('/chat/message', [\App\Http\Controllers\ChatController::class, 'sendMessage'])->name('chat.message');
});

require __DIR__.'/settings.php';
