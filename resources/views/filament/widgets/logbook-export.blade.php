<x-filament-widgets::widget>
    <x-filament::section
        heading="Export Logbook"
        description="Pilih format export dan filter data logbook sesuai kebutuhan"
    >
        <form wire:submit="export" class="space-y-4">
            <!-- Filter Section -->
            <div class="space-y-4">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="fi-fo-field-wrp-label inline-flex items-center gap-x-3">
                            <span class="text-sm font-medium leading-6 text-gray-950 dark:text-white">
                                Nama Mahasiswa (Opsional)
                            </span>
                        </label>
                        <div class="mt-2">
                            <input 
                                type="text" 
                                wire:model="data.student_name" 
                                placeholder="Filter berdasarkan nama" 
                                class="fi-input block w-full border-gray-300 rounded-lg shadow-sm focus:border-primary-600 focus:ring-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-white"
                            />
                        </div>
                    </div>

                    <div>
                        <label class="fi-fo-field-wrp-label inline-flex items-center gap-x-3">
                            <span class="text-sm font-medium leading-6 text-gray-950 dark:text-white">
                                NIM Mahasiswa (Opsional)
                            </span>
                        </label>
                        <div class="mt-2">
                            <input 
                                type="text" 
                                wire:model="data.student_nim" 
                                placeholder="Filter berdasarkan NIM" 
                                class="fi-input block w-full border-gray-300 rounded-lg shadow-sm focus:border-primary-600 focus:ring-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-white"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <!-- Export Format Section -->
            <div class="space-y-3">
                <label class="fi-fo-field-wrp-label inline-flex items-center gap-x-3">
                    <span class="text-sm font-medium leading-6 text-gray-950 dark:text-white">
                        Format Export
                    </span>
                </label>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <label class="relative flex cursor-pointer rounded-lg border p-3 transition {{ $data['export_type'] === 'excel' ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 dark:border-primary-500' : 'border-gray-300 dark:border-white/10 hover:border-gray-400 dark:hover:border-white/20' }}">
                        <input 
                            type="radio" 
                            wire:model="data.export_type" 
                            value="excel" 
                            class="sr-only"
                        />
                        <div class="flex items-center gap-3 w-full">
                            <div class="flex-1 min-w-0">
                                <p class="text-sm font-medium {{ $data['export_type'] === 'excel' ? 'text-primary-900 dark:text-primary-100' : 'text-gray-900 dark:text-white' }}">
                                    📊 Excel
                                </p>
                                <p class="text-xs text-gray-500 dark:text-gray-400">
                                    Format CSV untuk Excel
                                </p>
                            </div>
                            @if($data['export_type'] === 'excel')
                                <div class="flex-shrink-0">
                                    <span class="text-primary-600 dark:text-primary-400">✓</span>
                                </div>
                            @endif
                        </div>
                    </label>

                    <label class="relative flex cursor-pointer rounded-lg border p-3 transition {{ $data['export_type'] === 'pdf' ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 dark:border-primary-500' : 'border-gray-300 dark:border-white/10 hover:border-gray-400 dark:hover:border-white/20' }}">
                        <input 
                            type="radio" 
                            wire:model="data.export_type" 
                            value="pdf" 
                            class="sr-only"
                        />
                        <div class="flex items-center gap-3 w-full">
                            <div class="flex-1 min-w-0">
                                <p class="text-sm font-medium {{ $data['export_type'] === 'pdf' ? 'text-primary-900 dark:text-primary-100' : 'text-gray-900 dark:text-white' }}">
                                    📄 PDF
                                </p>
                                <p class="text-xs text-gray-500 dark:text-gray-400">
                                    Format resmi Polban
                                </p>
                            </div>
                            @if($data['export_type'] === 'pdf')
                                <div class="flex-shrink-0">
                                    <span class="text-primary-600 dark:text-primary-400">✓</span>
                                </div>
                            @endif
                        </div>
                    </label>
                </div>
            </div>

            <!-- Action Button -->
            <div class="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <p class="text-xs text-gray-500 dark:text-gray-400">
                    File akan otomatis terunduh setelah proses selesai
                </p>
                <x-filament::button 
                    type="submit" 
                    icon="heroicon-o-arrow-down-tray"
                    size="lg"
                >
                    Download Export
                </x-filament::button>
            </div>
        </form>
    </x-filament::section>
</x-filament-widgets::widget>
