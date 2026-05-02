<x-filament-panels::page>
    @php
        $flattened = $this->getFlattenedDocumentations();
        $activeRecord = $this->getActiveRecord();
        
        $currentIndex = $flattened->search(fn($f) => $f->id === ($activeRecord->id ?? 0));
        $prev = $currentIndex > 0 ? $flattened[$currentIndex - 1] : null;
        $next = $currentIndex < $flattened->count() - 1 ? $flattened[$currentIndex + 1] : null;
    @endphp

    <div class="docs-container">
        <!-- Sidebar Navigation -->
        <aside class="docs-sidebar">
            <div class="sidebar-inner">
                @foreach($this->getDocumentations() as $category => $items)
                    <div class="nav-group">
                        <h4 class="nav-category">{{ $category }}</h4>
                        <nav class="nav-list">
                            @foreach($items as $item)
                                <a href="?record={{ $item->id }}" 
                                   class="nav-item {{ ($activeRecord->id ?? null) === $item->id ? 'active' : '' }}">
                                    <span class="nav-dot"></span>
                                    {{ $item->title }}
                                </a>
                            @endforeach
                        </nav>
                    </div>
                @endforeach
                
                @if(auth()->user()->role === 'admin')
                <div class="admin-panel-cta">
                    <p>Kontribusi Konten</p>
                    <a href="/admin/admin-documentations" class="btn-primary-docs">
                        Edit Dokumentasi
                    </a>
                </div>
                @endif
            </div>
        </aside>

        <!-- Main Content -->
        <main class="docs-content">
            @if($activeRecord)
                <article class="docs-card active-page">
                    <header class="article-header">
                        <div>
                            <span class="article-category-label">{{ $activeRecord->category }}</span>
                            <h3>{{ $activeRecord->title }}</h3>
                        </div>
                    </header>
                    
                    <div class="prose-body">
                        {!! $activeRecord->content !!}
                    </div>

                    <div class="article-footer">
                        <div class="nav-buttons">
                            <div class="prev-btn-container">
                                @if($prev)
                                    <a href="?record={{ $prev->id }}" class="nav-btn prev">
                                        <span class="btn-label">Sebelumnya</span>
                                        <span class="btn-title">{{ $prev->title }}</span>
                                    </a>
                                @endif
                            </div>
                            <div class="next-btn-container">
                                @if($next)
                                    <a href="?record={{ $next->id }}" class="nav-btn next">
                                        <span class="btn-label">Selanjutnya</span>
                                        <span class="btn-title">{{ $next->title }}</span>
                                    </a>
                                @endif
                            </div>
                        </div>
                    </div>
                </article>
            @else
                <div class="docs-empty">
                    <p>Belum ada dokumentasi tersedia.</p>
                </div>
            @endif
        </main>
    </div>

    <style>
        /* --- General Layout --- */
        .docs-container {
            display: flex;
            gap: 2.5rem;
            align-items: flex-start;
        }

        /* --- Sidebar Navigation (Left) --- */
        .docs-sidebar {
            width: 280px;
            flex-shrink: 0;
            position: sticky;
            top: 2rem;
            height: fit-content;
        }

        .sidebar-inner {
            max-height: calc(100vh - 8rem);
            overflow-y: auto;
            padding-right: 1rem;
        }

        .nav-group {
            margin-bottom: 2rem;
        }

        .nav-category {
            font-size: 0.65rem;
            font-weight: 900;
            text-transform: uppercase;
            color: #ef4444;
            letter-spacing: 0.15em;
            margin-bottom: 0.75rem;
            padding-bottom: 0.4rem;
            border-bottom: 1px solid rgba(239, 68, 68, 0.1);
        }

        .nav-list {
            display: flex;
            flex-direction: column;
            gap: 0.4rem;
        }

        .nav-item {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            font-size: 0.85rem;
            font-weight: 500;
            color: #6b7280;
            text-decoration: none;
            transition: all 0.2s;
            padding: 0.3rem 0;
        }

        .dark .nav-item { color: #9ca3af; }

        .nav-item.active {
            color: #ef4444;
            font-weight: 700;
        }

        .nav-item:hover {
            color: #ef4444;
            transform: translateX(4px);
        }

        .nav-dot {
            width: 5px;
            height: 5px;
            background-color: #d1d5db;
            border-radius: 50%;
            transition: all 0.2s;
        }

        .nav-item.active .nav-dot,
        .nav-item:hover .nav-dot {
            background-color: #ef4444;
            transform: scale(1.4);
        }

        /* --- Main Content Area --- */
        .docs-content {
            flex: 1;
            min-width: 0;
        }

        /* --- Article Cards --- */
        .docs-card {
            background: #fff;
            border: 1px solid #e5e7eb;
            border-radius: 1.25rem;
            padding: 3rem;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }

        .dark .docs-card {
            background: #111827;
            border-color: #1f2937;
            box-shadow: none;
        }

        .article-header {
            margin-bottom: 2.5rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid #f3f4f6;
        }

        .dark .article-header { border-bottom-color: #1f2937; }

        .article-category-label {
            font-size: 0.7rem;
            font-weight: 800;
            text-transform: uppercase;
            color: #ef4444;
            letter-spacing: 0.1em;
            margin-bottom: 0.5rem;
            display: block;
        }

        .article-header h3 {
            font-size: 2.25rem;
            font-weight: 800;
            color: #111827;
            line-height: 1.1;
        }

        .dark .article-header h3 { color: #fff; }

        /* --- Prose Content --- */
        .prose-body {
            font-size: 1.1rem;
            line-height: 1.8;
            color: #374151;
        }

        .dark .prose-body { color: #d1d5db; }
        .prose-body h2 { margin: 2.5rem 0 1.25rem; font-weight: 800; font-size: 1.5rem; color: #111827; }
        .prose-body h3 { margin: 2rem 0 1rem; font-weight: 700; font-size: 1.25rem; color: #111827; }
        .dark .prose-body h2, .dark .prose-body h3 { color: #fff; }
        .prose-body p { margin-bottom: 1.5rem; }
        .prose-body ul { list-style: disc; margin-left: 1.5rem; margin-bottom: 1.5rem; }
        .prose-body li { margin-bottom: 0.5rem; }
        .prose-body strong { color: #111827; font-weight: 700; }
        .dark .prose-body strong { color: #fff; }
        .prose-body img { border-radius: 1rem; margin: 2.5rem 0; border: 1px solid #f3f4f6; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }

        /* --- Nav Buttons --- */
        .article-footer {
            margin-top: 5rem;
            padding-top: 2rem;
            border-top: 1px solid #f3f4f6;
        }

        .dark .article-footer { border-top-color: #1f2937; }

        .nav-buttons {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
        }

        .nav-btn {
            display: flex;
            flex-direction: column;
            padding: 1.5rem;
            border: 1px solid #e5e7eb;
            border-radius: 1rem;
            text-decoration: none;
            transition: all 0.2s;
            height: 100%;
        }

        .dark .nav-btn { border-color: #1f2937; }

        .nav-btn:hover {
            border-color: #ef4444;
            background: rgba(239, 68, 68, 0.02);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(239, 68, 68, 0.1);
        }

        .btn-label {
            font-size: 0.7rem;
            font-weight: 800;
            text-transform: uppercase;
            color: #9ca3af;
            margin-bottom: 0.5rem;
        }

        .btn-title {
            font-size: 1rem;
            font-weight: 700;
            color: #111827;
        }

        .dark .btn-title { color: #fff; }

        .nav-btn.next { text-align: right; }

        /* --- Admin CTA --- */
        .admin-panel-cta { margin-top: 3rem; padding: 1.25rem; background: #f9fafb; border-radius: 0.75rem; border: 1px solid #e5e7eb; }
        .dark .admin-panel-cta { background: #1f2937; border-color: #374151; }
        .admin-panel-cta p { font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: #6b7280; margin-bottom: 0.75rem; }
        .btn-primary-docs { display: block; text-align: center; background: #ef4444; color: #fff; padding: 0.5rem; border-radius: 0.5rem; font-size: 0.8rem; font-weight: 700; text-decoration: none; }
    </style>
</x-filament-panels::page>
