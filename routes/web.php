<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::prefix('laporan')->name('laporan.')->group(function () {
        Route::get('/', [App\Http\Controllers\LaporanController::class, 'index'])->name('index');
        Route::get('/create', [App\Http\Controllers\LaporanController::class, 'create'])->name('create');
        Route::post('/', [App\Http\Controllers\LaporanController::class, 'store'])->name('store');
        Route::get('/{laporan}', [App\Http\Controllers\LaporanController::class, 'show'])->name('show');
        Route::get('/{laporan}/edit', [App\Http\Controllers\LaporanController::class, 'edit'])->name('edit');
        Route::put('/{laporan}', [App\Http\Controllers\LaporanController::class, 'update'])->name('update');
        Route::delete('/{laporan}', [App\Http\Controllers\LaporanController::class, 'destroy'])->name('destroy');
    });
});

require __DIR__.'/settings.php';
