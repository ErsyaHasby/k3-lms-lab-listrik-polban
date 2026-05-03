import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Search, MapPin, Building2, Briefcase, Plus } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Components/ui/select";
import { useState, useEffect } from 'react';
import { useDebounce } from 'use-debounce';

interface Internship {
    id: number;
    name: string;
    sector: string;
    location: string;
    description: string; // HTML content from rich text
    contact: string;
    benefits: string; // HTML content from rich text
    created_at: string;
}

interface Props {
    internships: {
        data: Internship[];
        links: any[];
    };
    sectors: string[];
    filters: {
        search: string;
        sector: string;
    };
}

export default function Index({ internships, sectors, filters }: Props) {
    const { auth } = usePage().props as any;
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [debouncedSearch] = useDebounce(searchTerm, 500);

    const handleSearch = (term: string) => {
        router.get(route('internships.index'), {
            search: term,
            sector: filters.sector
        }, { preserveState: true, replace: true });
    };

    const handleFilter = (sector: string) => {
        router.get(route('internships.index'), {
            search: searchTerm,
            sector: sector === 'all' ? '' : sector
        }, { preserveState: true });
    };

    // Use effect to trigger search when debounced value changes
    useEffect(() => {
        if (debouncedSearch !== (filters.search || '')) {
            handleSearch(debouncedSearch);
        }
    }, [debouncedSearch]);


    return (
        <DashboardLayout user={auth.user}>
            <Head title="Database Tempat Magang" />

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Database Tempat Magang</h1>
                        <p className="text-muted-foreground mt-1">
                            Temukan rekomendasi tempat magang dari mahasiswa sebelumnya.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={route('internships.create')}>
                            <Plus className="w-4 h-4 mr-2" />
                            Ajukan Tempat Magang
                        </Link>
                    </Button>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-8 bg-card p-4 rounded-lg border border-border">
                    <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Cari PT, Lokasi, atau Bidang..."
                            className="pl-9"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="w-full sm:w-[200px]">
                        <Select
                            defaultValue={filters.sector || 'all'}
                            onValueChange={handleFilter}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filter Bidang" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Semua Bidang</SelectItem>
                                {sectors.map((sector) => (
                                    <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {internships.data.map((item) => (
                        <Card key={item.id} className="flex flex-col h-full hover:shadow-md transition-shadow">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <CardTitle className="text-xl line-clamp-2" title={item.name}>
                                            {item.name}
                                        </CardTitle>
                                        <CardDescription className="flex items-center mt-1">
                                            <MapPin className="w-3 h-3 mr-1" />
                                            {item.location}
                                        </CardDescription>
                                    </div>
                                    <Badge variant="secondary" className="whitespace-nowrap">
                                        {item.sector}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold mb-1 flex items-center">
                                        <Briefcase className="w-3 h-3 mr-1" /> Keterangan / Syarat
                                    </h4>
                                    <div
                                        className="text-sm text-muted-foreground line-clamp-3 prose prose-sm dark:prose-invert max-w-none"
                                        dangerouslySetInnerHTML={{ __html: item.description || 'Tidak ada keterangan detail.' }}
                                    />
                                </div>
                                {item.benefits && (
                                    <div>
                                        <h4 className="text-sm font-semibold mb-1">Benefit</h4>
                                        <div
                                            className="text-sm text-muted-foreground line-clamp-2 prose prose-sm dark:prose-invert max-w-none"
                                            dangerouslySetInnerHTML={{ __html: item.benefits }}
                                        />
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter className="pt-4 border-t border-border/50 bg-muted/20">
                                {item.contact ? (
                                    <div className="w-full">
                                        <p className="text-xs text-muted-foreground mb-1 font-semibold">Kontak:</p>
                                        <p className="text-sm truncate select-all">{item.contact}</p>
                                    </div>
                                ) : (
                                    <p className="text-xs text-muted-foreground italic">Kontak tidak tersedia</p>
                                )}
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                {internships.data.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        <Building2 className="w-12 h-12 mx-auto mb-4 opacity-20" />
                        <p>Tidak ada data tempat magang ditemukan.</p>
                        {searchTerm && <p className="text-sm">Coba ubah kata kunci pencarian.</p>}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
