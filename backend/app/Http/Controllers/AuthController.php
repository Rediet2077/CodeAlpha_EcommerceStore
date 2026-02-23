<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\EmailOtp;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use App\Mail\OtpMail;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    /**
     * Send OTP to the provided email address.
     */
    public function sendOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        $email = $request->email;

        // Delete any existing OTPs for this email
        EmailOtp::where('email', $email)->delete();

        // Generate a 6-digit OTP
        $otp = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);

        // Store the OTP with 10-minute expiry
        EmailOtp::create([
            'email' => $email,
            'otp' => $otp,
            'expires_at' => Carbon::now()->addMinutes(10),
        ]);

        // Try to send the OTP email (non-blocking for dev)
        $emailSent = false;
        try {
            Mail::to($email)->send(new OtpMail($otp));
            $emailSent = true;
            Log::info("OTP email sent to {$email}");
        } catch (\Exception $e) {
            Log::warning("Email sending failed for {$email}: " . $e->getMessage());
        }

        Log::info("Generated OTP for {$email}: {$otp}");

        // In development: return OTP in the response so frontend can auto-fill it
        // TODO: Remove 'otp' from response in production!
        return response()->json([
            'message' => $emailSent 
                ? 'OTP sent to your email' 
                : 'Email delivery failed, but you can use the code below',
            'otp' => $otp,  // DEV ONLY — remove in production
            'email_sent' => $emailSent,
        ], 200);
    }

    /**
     * Register a new user (requires valid OTP).
     */
    public function register(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6|confirmed',
            'otp' => 'required|string|size:6',
        ]);

        // Verify OTP
        $otpRecord = EmailOtp::where('email', $data['email'])
            ->where('otp', $data['otp'])
            ->first();

        if (!$otpRecord) {
            return response()->json(['message' => 'Invalid OTP code'], 422);
        }

        if ($otpRecord->isExpired()) {
            $otpRecord->delete();
            return response()->json(['message' => 'OTP has expired. Please request a new one.'], 422);
        }

        // OTP is valid — delete it and create the user
        $otpRecord->delete();

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json(['user' => $user, 'token' => $token], 201);
    }

    public function login(Request $request)
    {
        $data = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json(['user' => $user, 'token' => $token]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out']);
    }

    public function me(Request $request)
    {
        return response()->json($request->user());
    }
}
