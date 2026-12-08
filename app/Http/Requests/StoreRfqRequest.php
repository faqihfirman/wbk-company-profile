<?php

namespace App\Http\Requests;

use App\Enums\RfqBuildingType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreRfqRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'company' => ['nullable', 'string', 'max:160'],
            'email' => ['required', 'email:rfc', 'max:160'],
            'phone' => ['required', 'string', 'max:30', 'regex:/^[0-9+()\-\s]{6,30}$/'],
            'building_type' => ['required', Rule::enum(RfqBuildingType::class)],
            'location' => ['nullable', 'string', 'max:160'],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
            // Honeypot: real users never see or fill this field.
            'website' => ['nullable', 'max:0'],
        ];
    }

    public function messages(): array
    {
        return [
            'required' => ':attribute wajib diisi.',
            'email' => 'Format email tidak valid.',
            'phone.regex' => 'Nomor telepon tidak valid.',
            'message.min' => 'Deskripsi minimal 10 karakter.',
            'max' => ':attribute terlalu panjang.',
        ];
    }

    public function attributes(): array
    {
        return [
            'name' => 'Nama',
            'email' => 'Email',
            'phone' => 'Telepon',
            'building_type' => 'Jenis bangunan',
            'message' => 'Deskripsi',
        ];
    }
}
