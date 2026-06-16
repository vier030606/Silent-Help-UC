<?php

namespace App\Http\Controllers;

use App\Events\MessageSent;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ChatController extends Controller
{
    public function getConversation(Request $request, \App\Models\Offer $offer)
    {
        $user = $request->user();
        
        // Ensure user is either the person who made the offer or the help requester
        $isOfferer = $offer->user_id === $user->id;
        $isRequester = $offer->helpRequest->user_id === $user->id;

        if (!$isOfferer && !$isRequester) {
            abort(403, 'Unauthorized action.');
        }
        
        $conversation = Conversation::firstOrCreate(
            ['offer_id' => $offer->id],
            ['status' => 'open']
        );

        $messages = $conversation->messages()->with('user')->get();

        return response()->json([
            'conversation' => $conversation,
            'messages' => $messages,
        ]);
    }

    public function sendMessage(Request $request)
    {
        $request->validate([
            'body' => 'required|string',
            'conversation_id' => 'required|exists:conversations,id'
        ]);

        $conversation = Conversation::with('offer.user', 'offer.helpRequest')->findOrFail($request->conversation_id);
        
        $user = $request->user();
        $isOfferer = $conversation->offer->user_id === $user->id;
        $isRequester = $conversation->offer->helpRequest->user_id === $user->id;

        if (!$isOfferer && !$isRequester) {
            abort(403, 'Unauthorized action.');
        }

        $message = Message::create([
            'conversation_id' => $conversation->id,
            'user_id' => $user->id,
            'body' => $request->body,
        ]);

        $message->load('user');

        broadcast(new MessageSent($message))->toOthers();

        return response()->json($message);
    }


}
