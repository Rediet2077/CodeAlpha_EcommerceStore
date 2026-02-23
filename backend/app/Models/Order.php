<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Order extends Model
{
    protected $fillable = [
        'user_id', 'total_amount', 'status',
        'payment_method', 'tx_ref', 'chapa_reference',
        'items', 'first_name', 'last_name', 'email', 'address', 'city'
    ];

    protected $casts = [
        'items' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
