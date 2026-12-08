<x-mail::message>
# Permintaan penawaran baru

| | |
| --- | --- |
| Nama | {{ $rfq->name }} |
| Perusahaan | {{ $rfq->company ?: '-' }} |
| Email | {{ $rfq->email }} |
| Telepon | {{ $rfq->phone }} |
| Jenis bangunan | {{ $rfq->building_type->getLabel() }} |
| Lokasi | {{ $rfq->location ?: '-' }} |

**Deskripsi**

{{ $rfq->message }}

<x-mail::button :url="url('/admin/rfq-requests/'.$rfq->id.'/edit')">
Buka di admin panel
</x-mail::button>
</x-mail::message>
