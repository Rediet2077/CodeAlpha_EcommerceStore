<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('payment_method')->default('cbe')->after('status');
            $table->string('tx_ref')->nullable()->unique()->after('payment_method');
            $table->string('chapa_reference')->nullable()->after('tx_ref');
            $table->json('items')->nullable()->after('chapa_reference');
            $table->string('first_name')->nullable()->after('items');
            $table->string('last_name')->nullable()->after('first_name');
            $table->string('email')->nullable()->after('last_name');
            $table->string('address')->nullable()->after('email');
            $table->string('city')->nullable()->after('address');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn([
                'payment_method', 'tx_ref', 'chapa_reference',
                'items', 'first_name', 'last_name', 'email', 'address', 'city'
            ]);
        });
    }
};
