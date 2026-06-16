<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;

class GoogleController extends Controller
{
    public function redirect()
    {
        return Socialite::driver('google')->redirect();
    }

    public function callback()
    {
        try {
            $googleUser = Socialite::driver('google')->user();
        } catch (\Exception $e) {
            return redirect('/login')->withErrors(['google' => 'Failed to authenticate with Google.']);
        }

        // Domain restriction
        if (!str_ends_with($googleUser->email, '@student.ciputra.ac.id')) {
            return redirect('/login')->withErrors(['email' => 'Only Universitas Ciputra student emails (@student.ciputra.ac.id) are allowed.']);
        }

        $user = User::where('email', $googleUser->email)->orWhere('google_id', $googleUser->id)->first();

        if ($user) {
            $user->update([
                'google_id' => $googleUser->id,
                'avatar' => $googleUser->avatar,
            ]);
        } else {
            $user = User::create([
                'name' => $googleUser->name,
                'email' => $googleUser->email,
                'google_id' => $googleUser->id,
                'avatar' => $googleUser->avatar,
                'password' => null,
                'role' => 'student', // Default role
            ]);
        }

        Auth::login($user, true);

        return redirect()->route('dashboard');
    }
}
