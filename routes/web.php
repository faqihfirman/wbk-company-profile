<?php

use App\Http\Controllers\ArticleController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\RfqController;
use App\Http\Controllers\SeoController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PageController::class, 'home'])->name('home');
Route::get('/tentang', [PageController::class, 'about'])->name('about');
Route::redirect('/layanan', '/#layanan', 301);
Route::get('/portofolio', [ProjectController::class, 'index'])->name('portfolio.index');
Route::get('/portofolio/{slug}', [ProjectController::class, 'show'])->name('portfolio.show');
Route::get('/artikel', [ArticleController::class, 'index'])->name('articles.index');
Route::get('/artikel/{slug}', [ArticleController::class, 'show'])->name('articles.show');
Route::get('/sertifikasi', [PageController::class, 'certifications'])->name('certifications');
Route::get('/mitra-klien', [PageController::class, 'partners'])->name('partners');
Route::get('/kontak', [PageController::class, 'contact'])->name('contact');
Route::post('/kontak/rfq', [RfqController::class, 'store'])->middleware('throttle:rfq')->name('rfq.store');

Route::get('/sitemap.xml', [SeoController::class, 'sitemap']);
Route::get('/robots.txt', [SeoController::class, 'robots']);
