<?php

namespace App\Filament\Resources\Articles\Schemas;

use App\Enums\PublishStatus;
use App\Models\Article;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class ArticleForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->columns(3)
            ->components([
                Section::make('Konten')
                    ->columnSpan(2)
                    ->schema([
                        TextInput::make('title')
                            ->label('Judul')
                            ->required()
                            ->maxLength(255)
                            ->live(onBlur: true)
                            ->afterStateUpdated(function (Get $get, Set $set, ?string $state, ?Article $record) {
                                if (! $record?->exists || $record->status !== PublishStatus::Published) {
                                    $set('slug', Str::slug($state ?? ''));
                                }
                            }),
                        TextInput::make('slug')
                            ->required()
                            ->maxLength(255)
                            ->unique(ignoreRecord: true)
                            ->disabled(fn (?Article $record) => $record?->status === PublishStatus::Published)
                            ->helperText('Tidak bisa diubah setelah artikel terbit.'),
                        Textarea::make('excerpt')
                            ->label('Ringkasan')
                            ->rows(3),
                        RichEditor::make('body')
                            ->label('Isi')
                            ->required()
                            ->columnSpanFull()
                            ->fileAttachmentsDisk(config('filesystems.media_disk'))
                            ->fileAttachmentsDirectory('articles/attachments'),
                    ]),
                Section::make('Publikasi')
                    ->columnSpan(1)
                    ->schema([
                        Select::make('status')
                            ->options(PublishStatus::class)
                            ->default(PublishStatus::Draft)
                            ->required()
                            ->live(),
                        DateTimePicker::make('published_at')
                            ->label('Tanggal terbit')
                            ->default(now())
                            ->required(fn (Get $get) => $get('status') === PublishStatus::Published || $get('status') === 'published'),
                        Select::make('project_id')
                            ->label('Proyek terkait')
                            ->relationship('project', 'name')
                            ->searchable()
                            ->preload(),
                        Select::make('author_id')
                            ->label('Penulis')
                            ->relationship('author', 'name')
                            ->default(fn () => auth()->id())
                            ->searchable()
                            ->preload(),
                        FileUpload::make('cover_image')
                            ->label('Gambar sampul')
                            ->image()
                            ->imageEditor()
                            ->disk(config('filesystems.media_disk'))
                            ->directory('articles/covers')
                            ->maxSize(4096),
                    ]),
                Section::make('SEO')
                    ->columnSpanFull()
                    ->collapsed()
                    ->schema([
                        TextInput::make('meta_title')->maxLength(255),
                        TextInput::make('meta_description')->maxLength(255),
                    ]),
            ]);
    }
}
