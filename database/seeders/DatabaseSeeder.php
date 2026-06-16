<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\HelpRequest;
use App\Models\Volunteer;
use App\Models\Offer;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create Admin
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@student.ciputra.ac.id',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // Create a Student
        $student1 = User::create([
            'name' => 'John Doe',
            'email' => 'johndoe@student.ciputra.ac.id',
            'password' => Hash::make('password'),
            'role' => 'student',
        ]);

        $student2 = User::create([
            'name' => 'Jane Smith',
            'email' => 'janesmith@student.ciputra.ac.id',
            'password' => Hash::make('password'),
            'role' => 'student',
        ]);

        // Create a Volunteer
        $volunteerUser = User::create([
            'name' => 'Alice Volunteer',
            'email' => 'alice@student.ciputra.ac.id',
            'password' => Hash::make('password'),
            'role' => 'volunteer',
        ]);

        $volunteer = Volunteer::create([
            'user_id' => $volunteerUser->id,
            'approval_status' => 'approved',
        ]);

        // Create Help Requests
        $request1 = HelpRequest::create([
            'user_id' => $student1->id,
            'title' => 'Need meal voucher for today',
            'category' => 'Food Assistance',
            'description' => 'I forgot my wallet at home and need some help with lunch today.',
            'urgency' => 'High',
            'anonymous' => false,
            'status' => 'pending',
        ]);

        $request2 = HelpRequest::create([
            'user_id' => $student2->id,
            'title' => 'Looking for Calculus Textbook',
            'category' => 'Academic Resources',
            'description' => 'Does anyone have a copy of Calculus 10th edition? I only need it for the weekend.',
            'urgency' => 'Medium',
            'anonymous' => true,
            'status' => 'pending',
        ]);

        // Offer Help
        Offer::create([
            'volunteer_id' => $volunteer->id,
            'help_request_id' => $request1->id,
            'message' => 'Hey, I have an extra meal voucher you can use. Meet me at the cafeteria!',
            'status' => 'pending',
        ]);
    }
}
