<?php

$user = \App\Models\User::first();
if ($user) {
    $user->update(['role' => 'volunteer']);
    \App\Models\Volunteer::firstOrCreate(
        ['user_id' => $user->id],
        ['approval_status' => 'approved']
    );
    echo "Updated user role to volunteer for ID: " . $user->id;
} else {
    echo "No users found.";
}
