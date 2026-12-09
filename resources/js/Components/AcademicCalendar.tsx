import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';

export interface ScheduleItem {
    id: number;
    title: string;
    schedule_date: string;
    start_time?: string | null;
    end_time?: string | null;
    kelas?: string | null;
    description?: string | null;
    practicum_id?: number | null;
    practicum?: { id: number; title: string } | null;
    lab?: { id: number; name: string } | null;
}

interface AcademicCalendarProps {
    schedules: ScheduleItem[];
    isStudent?: boolean;
    userNim?: string;
    userName?: string;
}

const MONTH_NAMES = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export default function AcademicCalendar({
    schedules = [],
    isStudent = false,
    userNim = '',
    userName = '',
}: AcademicCalendarProps) {
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const [selectedDate, setSelectedDate] = useState<string>(today.toISOString().slice(0, 10));

    const scheduleMap = useMemo(() => {
        const map: Record<string, ScheduleItem[]> = {};
        schedules.forEach((s) => {
            const key = s.schedule_date?.slice(0, 10);
            if (!key) return;
            if (!map[key]) map[key] = [];
            map[key].push(s);
        });
        return map;
    }, [schedules]);

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

    const prevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear((y) => y - 1);
        } else {
            setCurrentMonth((m) => m - 1);
        }
    };

    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear((y) => y + 1);
        } else {
            setCurrentMonth((m) => m + 1);
        }
    };

    const selectedSchedules = scheduleMap[selectedDate] || [];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Calendar Grid */}
            <div className="lg:col-span-7 rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <CalendarIcon className="h-5 w-5 text-red-600" aria-hidden="true" />
                        <h3 className="font-heading text-base font-bold text-zinc-950">
                            {MONTH_NAMES[currentMonth]} {currentYear}
                        </h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <button
                            type="button"
                            onClick={prevMonth}
                            aria-label="Bulan sebelumnya"
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                        >
                            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={nextMonth}
                            aria-label="Bulan berikutnya"
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                        >
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-zinc-500 mb-2">
                    {DAY_NAMES.map((d) => (
                        <div key={d} className="py-1">{d}</div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                        <div key={`empty-${idx}`} className="h-11" />
                    ))}

                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                        const day = idx + 1;
                        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const hasEvents = (scheduleMap[dateStr]?.length || 0) > 0;
                        const isSelected = selectedDate === dateStr;
                        const isToday = today.toISOString().slice(0, 10) === dateStr;

                        return (
                            <button
                                type="button"
                                key={dateStr}
                                onClick={() => setSelectedDate(dateStr)}
                                className={`relative flex h-11 flex-col items-center justify-center rounded-lg font-numeric text-sm transition-colors ${
                                    isSelected
                                        ? 'bg-zinc-950 font-bold text-white'
                                        : isToday
                                        ? 'border border-red-500 bg-red-50 font-semibold text-red-700'
                                        : hasEvents
                                        ? 'bg-red-50/70 font-semibold text-zinc-900 hover:bg-red-100'
                                        : 'text-zinc-700 hover:bg-zinc-100'
                                }`}
                            >
                                <span>{day}</span>
                                {hasEvents && (
                                    <span
                                        className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                                            isSelected ? 'bg-red-500' : 'bg-red-600'
                                        }`}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Selected Day Details */}
            <div className="lg:col-span-5 rounded-xl border border-zinc-200 bg-white p-5 flex flex-col">
                <p className="text-xs font-semibold text-red-700">Jadwal Tanggal Dipilih</p>
                <h3 className="font-heading text-base font-bold text-zinc-950 mt-0.5 mb-4">
                    {new Date(selectedDate + 'T00:00:00').toLocaleDateString('id-ID', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                    })}
                </h3>

                {selectedSchedules.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center rounded-lg border border-dashed border-zinc-200 bg-zinc-50 p-6 text-center">
                        <p className="text-sm font-medium text-zinc-700">Tidak ada jadwal praktikum</p>
                        <p className="mt-1 text-xs text-zinc-500">
                            Pilih tanggal yang bertanda titik merah pada kalender untuk melihat detail jadwal.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {selectedSchedules.map((item) => (
                            <div
                                key={item.id}
                                className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 space-y-2"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <p className="font-heading text-sm font-bold text-zinc-950">
                                        {item.practicum?.title || item.title}
                                    </p>
                                    {item.kelas && (
                                        <span className="shrink-0 rounded bg-zinc-950 px-2 py-0.5 text-[11px] font-semibold text-white">
                                            {item.kelas}
                                        </span>
                                    )}
                                </div>

                                <div className="flex flex-wrap gap-3 text-xs text-zinc-600">
                                    {(item.start_time || item.end_time) && (
                                        <span className="inline-flex items-center gap-1 font-numeric">
                                            <Clock className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                                            {item.start_time?.slice(0, 5) || '--:--'} - {item.end_time?.slice(0, 5) || '--:--'}
                                        </span>
                                    )}
                                    {item.lab?.name && (
                                        <span className="inline-flex items-center gap-1">
                                            <MapPin className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                                            {item.lab.name}
                                        </span>
                                    )}
                                </div>

                                {item.description && (
                                    <p className="text-xs text-zinc-600">{item.description}</p>
                                )}

                                {isStudent && item.practicum_id && (
                                    <div className="pt-1 flex flex-wrap gap-2">
                                        <a
                                            href={`/pretest?nim=${encodeURIComponent(userNim)}&name=${encodeURIComponent(userName)}&redirect=/practicum/${item.practicum_id}`}
                                            className="inline-flex min-h-[36px] items-center rounded-md bg-red-600 px-3 text-xs font-semibold text-white hover:bg-red-700"
                                        >
                                            Isi Pre-Test
                                        </a>
                                        <a
                                            href={`/practicum/${item.practicum_id}`}
                                            className="inline-flex min-h-[36px] items-center rounded-md border border-zinc-300 bg-white px-3 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
                                        >
                                            Alur K3
                                        </a>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
