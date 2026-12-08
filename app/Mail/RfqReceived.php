<?php

namespace App\Mail;

use App\Models\RfqRequest;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class RfqReceived extends Mailable
{
    public function __construct(public RfqRequest $rfq) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            replyTo: [new Address($this->rfq->email, $this->rfq->name)],
            subject: 'Permintaan penawaran baru dari '.$this->rfq->name,
        );
    }

    public function content(): Content
    {
        return new Content(markdown: 'mail.rfq-received');
    }
}
