import { useState } from 'react';
import { Button } from '@/Components/ui/button';
import { Card, CardContent } from '@/Components/ui/card';
import { Download, X, FileText, Calendar, Filter, Loader2 } from 'lucide-react';
import { Badge } from '@/Components/ui/badge';

interface ExportModalProps {
    isOpen: boolean;
    onClose: () => void;
    practicums?: any[];
}

export default function LecturerExportModal({ isOpen, onClose, practicums = [] }: ExportModalProps) {
    const [format, setFormat] = useState<'xlsx' | 'pdf'>('xlsx');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [practicumId, setPracticumId] = useState<string>('');
    const [isExporting, setIsExporting] = useState(false);

    if (!isOpen) return null;

    const handleExport = async () => {
        setIsExporting(true);
        try {
            const params = new URLSearchParams({
                format,
                filter_type: practicumId || dateFrom ? 'custom' : 'all',
                ...(practicumId && { practicum_id: practicumId }),
                ...(dateFrom && { date_from: dateFrom }),
                ...(dateTo && { date_to: dateTo }),
            });

            window.location.href = `/api/v1/lecturer/export?${params.toString()}`;
        } catch (error) {
            console.error('Export failed:', error);
        } finally {
            setTimeout(() => {
                setIsExporting(false);
                onClose();
            }, 1000);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
            <Card className="w-full max-w-lg border-border/50 shadow-2xl overflow-hidden rounded-[2rem]">
                <div className="bg-muted/30 border-b border-border/50 px-8 py-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-black text-foreground">Export Data Logbook</h2>
                        <p className="text-sm text-muted-foreground mt-1">Unduh rekapitulasi data praktikum mahasiswa</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-destructive/10 hover:text-destructive">
                        <X className="h-5 w-5" />
                    </Button>
                </div>
                
                <CardContent className="p-8 space-y-8">
                    {/* Format Selection */}
                    <div className="space-y-3">
                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Format Laporan</label>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setFormat('xlsx')}
                                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                                    format === 'xlsx' 
                                        ? 'border-green-500 bg-green-500/10 text-green-600 dark:text-green-400' 
                                        : 'border-border/50 hover:border-border text-muted-foreground'
                                }`}
                            >
                                <FileText className="h-8 w-8 mb-2" />
                                <span className="font-bold">Microsoft Excel</span>
                                <span className="text-[10px] mt-1 opacity-70">Format tabel lengkap</span>
                            </button>
                            <button
                                onClick={() => setFormat('pdf')}
                                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                                    format === 'pdf' 
                                        ? 'border-red-500 bg-red-500/10 text-red-600 dark:text-red-400' 
                                        : 'border-border/50 hover:border-border text-muted-foreground'
                                }`}
                            >
                                <FileText className="h-8 w-8 mb-2" />
                                <span className="font-bold">Dokumen PDF</span>
                                <span className="text-[10px] mt-1 opacity-70">Format cetak resmi</span>
                            </button>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <Filter className="h-4 w-4 text-primary" />
                            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Filter Data (Opsional)</label>
                        </div>
                        
                        <div className="space-y-4 p-5 rounded-2xl bg-secondary/30 border border-border/50">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-foreground">Modul Praktikum</label>
                                <select 
                                    className="w-full h-10 px-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    value={practicumId}
                                    onChange={(e) => setPracticumId(e.target.value)}
                                >
                                    <option value="">Semua Praktikum</option>
                                    {practicums.map(p => (
                                        <option key={p.id} value={p.id}>{p.title}</option>
                                    ))}
                                </select>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-foreground flex items-center gap-2">
                                        <Calendar className="h-3 w-3" /> Dari Tanggal
                                    </label>
                                    <input 
                                        type="date" 
                                        className="w-full h-10 px-3 rounded-xl border border-border/50 bg-background text-sm"
                                        value={dateFrom}
                                        onChange={(e) => setDateFrom(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-foreground flex items-center gap-2">
                                        <Calendar className="h-3 w-3" /> Sampai Tanggal
                                    </label>
                                    <input 
                                        type="date" 
                                        className="w-full h-10 px-3 rounded-xl border border-border/50 bg-background text-sm"
                                        value={dateTo}
                                        onChange={(e) => setDateTo(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/50">
                        <Button variant="ghost" onClick={onClose} className="font-bold">Batal</Button>
                        <Button 
                            onClick={handleExport} 
                            disabled={isExporting}
                            className="font-bold shadow-lg shadow-primary/20 px-8 rounded-xl"
                        >
                            {isExporting ? (
                                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Memproses...</>
                            ) : (
                                <><Download className="mr-2 h-4 w-4" /> Download Laporan</>
                            )}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
