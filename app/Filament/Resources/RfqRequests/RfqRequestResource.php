<?php

namespace App\Filament\Resources\RfqRequests;

use App\Filament\Resources\RfqRequests\Pages\CreateRfqRequest;
use App\Filament\Resources\RfqRequests\Pages\EditRfqRequest;
use App\Filament\Resources\RfqRequests\Pages\ListRfqRequests;
use App\Filament\Resources\RfqRequests\Schemas\RfqRequestForm;
use App\Filament\Resources\RfqRequests\Tables\RfqRequestsTable;
use App\Models\RfqRequest;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use UnitEnum;

class RfqRequestResource extends Resource
{
    protected static ?string $model = RfqRequest::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedInbox;

    protected static string|UnitEnum|null $navigationGroup = 'Permintaan';

    protected static ?int $navigationSort = 1;

    protected static ?string $modelLabel = 'Inbox RFQ';

    protected static ?string $pluralModelLabel = 'Inbox RFQ';

    protected static ?string $recordTitleAttribute = 'name';

    public static function form(Schema $schema): Schema
    {
        return RfqRequestForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return RfqRequestsTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListRfqRequests::route('/'),
            'create' => CreateRfqRequest::route('/create'),
            'edit' => EditRfqRequest::route('/{record}/edit'),
        ];
    }
}
