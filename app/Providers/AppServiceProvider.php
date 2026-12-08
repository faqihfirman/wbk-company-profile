<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Public RFQ form: 5 submissions per IP per hour; excess gets HTTP 429.
        RateLimiter::for('rfq', fn (Request $request) => Limit::perHour(5)->by($request->ip()));
    }
}
