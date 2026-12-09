<?php

namespace App\Http\Controllers;



use App\Models\Faq;
use App\Models\Guideline;
use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class DocumentationController extends Controller
{
    public function index(): Response
    {
        $faqs = Faq::where('is_active', true)->orderBy('order')->get();
        $guidelines = Guideline::where('is_active', true)->orderBy('order')->get();

        return Inertia::render('Documentation', [
            'faqs' => $faqs,
            'guidelines' => $guidelines,
        ]);
    }

    public function helpCenter(): Response
    {
        $faqs = Faq::where('is_active', true)->orderBy('order')->get();

        return Inertia::render('HelpCenter', [
            'faqs' => $faqs,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'required|string|max:1000',
        ]);

        ContactMessage::create($validated);

        return back()->with('status', 'Pesan Anda berhasil dikirim! Kami akan segera merespons.');
    }
}
