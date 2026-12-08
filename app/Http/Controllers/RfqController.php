<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreRfqRequest;
use App\Mail\RfqReceived;
use App\Models\RfqRequest;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;

class RfqController extends Controller
{
    public function store(StoreRfqRequest $request): RedirectResponse
    {
        $data = $request->safe()->except('website');

        // Honeypot filled: bots get the same success screen but nothing is stored.
        if (! $request->filled('website')) {
            $rfq = RfqRequest::create($data);

            try {
                Mail::to(SiteSetting::get('email', config('mail.from.address')))->send(new RfqReceived($rfq));
            } catch (\Throwable $e) {
                // The request is already saved in the inbox; a mail outage must not lose it.
                report($e);
            }
        }

        return back()->with('success', 'Permintaan penawaran terkirim. Tim kami akan menghubungi Anda.');
    }
}
