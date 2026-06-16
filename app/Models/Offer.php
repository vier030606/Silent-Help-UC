<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Offer extends Model
{
    protected $fillable = [
        'user_id',
        'help_request_id',
        'message',
        'status',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function helpRequest()
    {
        return $this->belongsTo(HelpRequest::class);
    }

    public function conversation()
    {
        return $this->hasOne(Conversation::class);
    }
}
