import { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { ScrollArea } from '@/Components/ui/scroll-area';
import { ChevronLeft, Menu, BookOpen, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import axios from 'axios';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/Components/ui/dropdown-menu';
import CommentsSection from '@/Components/LMS/CommentsSection';
import SelfHostedPlayer from '@/Components/LMS/SelfHostedPlayer';
import LatexContent from '@/Components/LMS/LatexContent';

export default function LearnShow({ course, material }: any) {
    const { auth } = usePage().props as any;
    const [isSidebarOpen, setSidebarOpen] = useState(true);

    // Format date helper
    const formatDate = (dateString: string) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title={`${material.title} - ${course.nama}`} />

            <div className="flex h-[calc(100vh-5rem)] overflow-hidden">
                {/* ... Sidebar ... */}
                <div className={cn(
                    "w-80 border-r bg-muted/10 flex flex-col transition-all duration-300",
                    !isSidebarOpen && "-ml-80"
                )}>
                    {/* Fixed: Use h-12 to match toolbar height exactly */}
                    <div className="h-12 px-4 border-b flex items-center justify-between shrink-0">
                        <span className="font-semibold text-sm truncate">{course.nama}</span>
                        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)} className="lg:hidden">
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                    </div>

                    <ScrollArea className="flex-1">
                        <div className="p-4 space-y-2">
                            {course.course_materials?.map((mat: any) => (
                                <Link
                                    key={mat.id}
                                    href={route('lms.learn.show', [course.id, mat.id])}
                                    className={cn(
                                        "block px-4 py-3 rounded-lg text-sm transition-colors",
                                        material.id === mat.id
                                            ? "bg-primary text-primary-foreground font-medium"
                                            : "hover:bg-muted text-foreground"
                                    )}
                                >
                                    {mat.title}
                                </Link>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">

                    {/* Toolbar - Fixed: Use h-12 to match sidebar header exactly */}
                    <div className="h-12 border-b flex items-center px-4 justify-between bg-background z-10 shrink-0">
                        <div className="flex items-center gap-2">
                            {!isSidebarOpen && (
                                <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)}>
                                    <Menu className="h-4 w-4" />
                                </Button>
                            )}
                            <h2 className="font-medium text-sm hidden sm:block">
                                <span className="font-bold">{material.title}</span>
                            </h2>
                        </div>
                    </div>

                    {/* Content Area - Scrollable with ALL items */}
                    <ScrollArea className="flex-1 p-4 md:p-12">
                        <div className="max-w-4xl mx-auto space-y-12 pb-20">

                            {/* Chapter Header with Badges */}
                            <div className="bg-muted/30 p-6 rounded-lg border">
                                <h1 className="text-2xl font-bold text-foreground mb-3">{material.title}</h1>

                                {/* Info Badges */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <Badge variant="outline" className="gap-1">
                                        <BookOpen className="h-3 w-3" />
                                        {course.nama}
                                    </Badge>
                                    {material.updated_at && (
                                        <Badge variant="secondary" className="gap-1">
                                            <Clock className="h-3 w-3" />
                                            Update: {formatDate(material.updated_at)}
                                        </Badge>
                                    )}
                                    {material.user_progress?.status === 'completed' && (
                                        <Badge variant="default" className="gap-1 bg-green-500 hover:bg-green-600">
                                            <CheckCircle2 className="h-3 w-3" />
                                            Selesai
                                        </Badge>
                                    )}
                                    {material.items?.length > 0 && (
                                        <Badge variant="outline">
                                            {material.items.length} Item
                                        </Badge>
                                    )}
                                </div>

                                {material.description && (
                                    <p className="text-base text-muted-foreground leading-relaxed">{material.description}</p>
                                )}
                            </div>

                            {/* Render All Items Sequentially */}
                            {material.items?.map((item: any, index: number) => (
                                <div key={item.id} className="space-y-4">

                                    <div className="flex items-center gap-3 mb-2">
                                        <Badge variant="secondary" className="text-xs uppercase tracking-wider opacity-70">
                                            {item.type === 'video' ? 'Video' :
                                                item.type === 'pdf' ? 'Dokumen' :
                                                    item.type === 'quiz' ? 'Kuis' : 'Materi'}
                                        </Badge>
                                        <div className="h-px bg-border flex-1" />
                                    </div>

                                    {/* Content Switcher */}
                                    {item.type === 'video' && (
                                        <div className="space-y-4">
                                            <SelfHostedPlayer
                                                videoUrl={`/storage/${item.content}`}
                                                checkpoints={item.checkpoints || []}
                                                materialItemId={item.id}
                                                duration={item.video_duration_seconds}
                                            />
                                            {item.body && (
                                                <LatexContent html={item.body} className="prose dark:prose-invert max-w-none" />
                                            )}
                                        </div>
                                    )}

                                    {item.type === 'pdf' && (
                                        <div className="space-y-4">
                                            {/* PDF with sidebar closed by default using pagemode=none */}
                                            <div className="w-full h-[800px] border rounded-lg overflow-hidden bg-muted">
                                                <iframe
                                                    src={`/storage/${item.content}#pagemode=none&navpanes=0`}
                                                    className="w-full h-full"
                                                    title="PDF Viewer"
                                                />
                                            </div>
                                            {item.body && (
                                                <LatexContent html={item.body} className="prose dark:prose-invert max-w-none" />
                                            )}
                                        </div>
                                    )}

                                    {item.type === 'text' && (
                                        <div className="prose dark:prose-invert max-w-none p-6 border rounded-lg bg-card">
                                            <LatexContent html={item.body} />
                                        </div>
                                    )}

                                </div>
                            ))}

                            {(!material.items || material.items.length === 0) && (
                                <div className="text-center py-12 text-muted-foreground italic">
                                    Belum ada materi di bab ini.
                                </div>
                            )}

                            {/* Comments Section */}
                            <CommentsSection
                                comments={material.comments}
                                courseId={course.id}
                                materialId={material.id}
                            />

                        </div>
                    </ScrollArea>

                </div>

            </div>
        </DashboardLayout>
    );
}
