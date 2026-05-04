<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class LaporanController extends Controller
{
    public function index()
    {
        return Inertia::render('laporan/index', [
            'laporans' => [] // Temporary empty array
        ]);
    }

    public function create(Request $request)
    {
        return Inertia::render('laporan/create', [
            'type' => $request->query('type', 'JPT')
        ]);
    }

    public function store(Request $request)
    {
        // To be implemented
    }

    public function show($id)
    {
        return Inertia::render('laporan/show', [
            'laporan' => null // Temporary null
        ]);
    }

    public function edit($id)
    {
        return Inertia::render('laporan/edit', [
            'laporan' => null // Temporary null
        ]);
    }

    public function update(Request $request, $id)
    {
        // To be implemented
    }

    public function destroy($id)
    {
        // To be implemented
    }
}
