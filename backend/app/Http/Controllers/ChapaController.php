<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class ChapaController extends Controller
{
    private string $baseUrl = 'https://api.chapa.co/v1';

    /**
     * Initialize a Chapa payment transaction.
     */
    public function initialize(Request $request)
    {
        $data = $request->validate([
            'amount'     => 'required|numeric|min:1',
            'email'      => 'required|email',
            'first_name' => 'required|string',
            'last_name'  => 'required|string',
            'address'    => 'nullable|string',
            'city'       => 'nullable|string',
            'items'      => 'required|array',
        ]);

        // Generate unique transaction reference
        $txRef = 'LUXE-' . Str::upper(Str::random(10)) . '-' . time();

        // Create order in DB as "pending"
        $order = Order::create([
            'user_id'        => auth()->id(),
            'total_amount'   => $data['amount'],
            'status'         => 'pending',
            'payment_method' => 'chapa',
            'tx_ref'         => $txRef,
            'items'          => $data['items'],
            'first_name'     => $data['first_name'],
            'last_name'      => $data['last_name'],
            'email'          => $data['email'],
            'address'        => $data['address'] ?? null,
            'city'           => $data['city'] ?? null,
        ]);

        // Get the frontend return URL
        $returnUrl = $request->header('Origin', 'http://localhost:3000') . '/payment/success?tx_ref=' . $txRef;

        // Call Chapa API to initialize payment
        $response = Http::withToken(config('services.chapa.secret'))
            ->post($this->baseUrl . '/transaction/initialize', [
                'amount'       => $data['amount'],
                'currency'     => 'ETB',
                'email'        => $data['email'],
                'first_name'   => $data['first_name'],
                'last_name'    => $data['last_name'],
                'tx_ref'       => $txRef,
                'callback_url' => url('/api/chapa/callback'),
                'return_url'   => $returnUrl,
                'customization' => [
                    'title'       => 'Luxe Jewels',
                    'description' => 'Payment for jewelry order',
                ],
            ]);

        if ($response->successful() && $response->json('status') === 'success') {
            return response()->json([
                'checkout_url' => $response->json('data.checkout_url'),
                'tx_ref'       => $txRef,
            ]);
        }

        // Payment init failed — clean up
        Log::error('Chapa init failed', ['response' => $response->json()]);
        $order->update(['status' => 'failed']);

        return response()->json([
            'message' => 'Failed to initialize payment',
            'error'   => $response->json('message', 'Unknown error'),
        ], 500);
    }

    /**
     * Verify a Chapa payment (called from frontend after redirect).
     */
    public function verify(Request $request)
    {
        $txRef = $request->query('tx_ref');

        if (!$txRef) {
            return response()->json(['message' => 'Missing tx_ref'], 400);
        }

        $order = Order::where('tx_ref', $txRef)->first();

        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        // Already verified
        if ($order->status === 'paid') {
            return response()->json([
                'message' => 'Payment already verified',
                'order'   => $order,
            ]);
        }

        // Call Chapa verify endpoint
        $response = Http::withToken(config('services.chapa.secret'))
            ->get($this->baseUrl . '/transaction/verify/' . $txRef);

        if ($response->successful() && $response->json('status') === 'success') {
            $chapaData = $response->json('data');

            $order->update([
                'status'          => 'paid',
                'chapa_reference' => $chapaData['reference'] ?? null,
            ]);

            return response()->json([
                'message' => 'Payment verified successfully',
                'order'   => $order->fresh(),
            ]);
        }

        Log::warning('Chapa verify failed', ['tx_ref' => $txRef, 'response' => $response->json()]);

        return response()->json([
            'message' => 'Payment verification failed',
            'status'  => $response->json('status', 'unknown'),
        ], 400);
    }

    /**
     * Handle Chapa webhook callback (server-to-server).
     */
    public function callback(Request $request)
    {
        Log::info('Chapa callback received', $request->all());

        $txRef = $request->input('tx_ref') ?? $request->input('trx_ref');

        if (!$txRef) {
            return response()->json(['message' => 'Missing tx_ref'], 400);
        }

        $order = Order::where('tx_ref', $txRef)->first();

        if ($order && $order->status !== 'paid') {
            // Verify via API to be safe
            $response = Http::withToken(config('services.chapa.secret'))
                ->get($this->baseUrl . '/transaction/verify/' . $txRef);

            if ($response->successful() && $response->json('status') === 'success') {
                $order->update([
                    'status'          => 'paid',
                    'chapa_reference' => $response->json('data.reference'),
                ]);
            }
        }

        return response()->json(['message' => 'Callback processed']);
    }
}
