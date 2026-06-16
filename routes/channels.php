<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('chat.{conversationId}', function ($user, $conversationId) {
    $conversation = \App\Models\Conversation::with('offer.user', 'offer.helpRequest')->find($conversationId);
    if (!$conversation) {
        return false;
    }
    
    $isOfferer = $conversation->offer->user_id === $user->id;
    $isRequester = $conversation->offer->helpRequest->user_id === $user->id;

    return $isOfferer || $isRequester; 
});
