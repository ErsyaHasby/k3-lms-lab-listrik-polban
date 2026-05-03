import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { RichTextEditor } from '@/Components/ui/rich-text-editor';
import { MarkdownRenderer } from '@/Components/ui/markdown-renderer';
import {
    MessageSquare,
    ArrowLeft,
    CheckCircle2,
    ThumbsUp,
    Clock,
    Eye,
    Edit,
    Trash2,
    User,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/Components/ui/alert-dialog";

interface Answer {
    id: number;
    body: string;
    is_accepted: boolean;
    votes_count: number;
    has_voted: boolean;
    created_at: string;
    user: {
        id: number;
        name: string;
    };
}

interface Topic {
    id: number;
    title: string;
    body: string;
    is_solved: boolean;
    views: number;
    created_at: string;
    user: {
        id: number;
        name: string;
    };
    solved_answer?: Answer;
}

interface Props {
    auth: any;
    topic: Topic;
    answers: Answer[];
    canEdit: boolean;
    canSolve: boolean;
}

export default function ForumShow({ auth, topic, answers, canEdit, canSolve }: Props) {
    const { flash } = usePage().props as any;
    const [editingAnswerId, setEditingAnswerId] = useState<number | null>(null);
    const [editingBody, setEditingBody] = useState('');

    const answerForm = useForm({
        body: '',
    });

    // Show toast notifications on flash
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
    }, [flash?.success]);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const handleSubmitAnswer = (e: React.FormEvent) => {
        e.preventDefault();
        answerForm.post(route('forum.answers.store', topic.id), {
            onSuccess: () => answerForm.reset(),
        });
    };

    const handleVote = (answerId: number) => {
        router.post(route('forum.answers.vote', answerId), {}, { preserveScroll: true });
    };

    const handleMarkAsSolved = (answerId: number) => {
        router.post(route('forum.solve', [topic.id, answerId]), {}, { preserveScroll: true });
    };

    const handleDeleteAnswer = (answerId: number) => {
        router.delete(route('forum.answers.destroy', answerId), { preserveScroll: true });
    };

    const handleUpdateAnswer = (answerId: number) => {
        router.put(route('forum.answers.update', answerId), { body: editingBody }, {
            preserveScroll: true,
            onSuccess: () => {
                setEditingAnswerId(null);
                setEditingBody('');
            },
        });
    };

    const startEditAnswer = (answer: Answer) => {
        setEditingAnswerId(answer.id);
        setEditingBody(answer.body);
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title={topic.title} />

            <div className="space-y-6">
                {/* Back Button */}
                <Button variant="ghost" asChild className="mb-4">
                    <Link href={route('forum.index')}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Kembali ke Forum
                    </Link>
                </Button>

                {/* Topic Card */}
                <Card>
                    <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    {topic.is_solved && (
                                        <Badge variant="default" className="bg-green-600">
                                            <CheckCircle2 className="h-3 w-3 mr-1" />
                                            Terjawab
                                        </Badge>
                                    )}
                                </div>
                                <CardTitle className="text-2xl">{topic.title}</CardTitle>
                            </div>
                            {canEdit && (
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={route('forum.edit', topic.id)}>
                                            <Edit className="h-4 w-4 mr-1" />
                                            Edit
                                        </Link>
                                    </Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="destructive" size="sm">
                                                <Trash2 className="h-4 w-4 mr-1" />
                                                Hapus
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Hapus Pertanyaan?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Pertanyaan ini akan dihapus beserta semua jawabannya.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                                <AlertDialogAction
                                                    onClick={() => router.delete(route('forum.destroy', topic.id))}
                                                >
                                                    Hapus
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <MarkdownRenderer content={topic.body} className="mb-4" />
                        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t">
                            <div className="flex items-center gap-1">
                                <User className="h-4 w-4" />
                                {topic.user.name}
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {formatDate(topic.created_at)}
                            </div>
                            <div className="flex items-center gap-1">
                                <Eye className="h-4 w-4" />
                                {topic.views} views
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Answers Section */}
                <div>
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <MessageSquare className="h-5 w-5" />
                        {answers.length} Jawaban
                    </h2>

                    <div className="space-y-4">
                        {answers.map((answer) => (
                            <Card
                                key={answer.id}
                                className={answer.is_accepted ? 'border-green-500 border-2' : ''}
                            >
                                <CardContent className="p-5">
                                    <div className="flex gap-4">
                                        {/* Vote Section */}
                                        <div className="flex flex-col items-center gap-2">
                                            <Button
                                                variant={answer.has_voted ? 'default' : 'outline'}
                                                size="sm"
                                                className="w-12 h-12 rounded-full"
                                                onClick={() => handleVote(answer.id)}
                                                title="Apakah ini membantu?"
                                            >
                                                <ThumbsUp className={`h-5 w-5 ${answer.has_voted ? '' : ''}`} />
                                            </Button>
                                            <span className="font-semibold text-lg">{answer.votes_count}</span>
                                            <span className="text-xs text-muted-foreground text-center">
                                                Membantu
                                            </span>
                                            {canSolve && (
                                                <Button
                                                    variant={answer.is_accepted ? 'default' : 'ghost'}
                                                    size="sm"
                                                    className={`mt-2 ${answer.is_accepted ? 'bg-green-600 hover:bg-green-700' : ''}`}
                                                    onClick={() => handleMarkAsSolved(answer.id)}
                                                    title={answer.is_accepted ? 'Batalkan sebagai solusi' : 'Tandai sebagai solusi'}
                                                >
                                                    <CheckCircle2 className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1">
                                            {answer.is_accepted && (
                                                <Badge className="bg-green-600 mb-2">
                                                    <CheckCircle2 className="h-3 w-3 mr-1" />
                                                    Jawaban Terbaik
                                                </Badge>
                                            )}

                                            {editingAnswerId === answer.id ? (
                                                <div className="space-y-4">
                                                    <RichTextEditor
                                                        value={editingBody}
                                                        onChange={(value) => setEditingBody(value)}
                                                        minHeight="150px"
                                                    />
                                                    <div className="flex gap-2">
                                                        <Button size="sm" onClick={() => handleUpdateAnswer(answer.id)}>
                                                            Simpan
                                                        </Button>
                                                        <Button size="sm" variant="outline" onClick={() => setEditingAnswerId(null)}>
                                                            Batal
                                                        </Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    <MarkdownRenderer content={answer.body} className="mb-4" />
                                                    <div className="flex items-center justify-between pt-4 border-t">
                                                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                            <div className="flex items-center gap-1">
                                                                <User className="h-4 w-4" />
                                                                {answer.user.name}
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <Clock className="h-4 w-4" />
                                                                {formatDate(answer.created_at)}
                                                            </div>
                                                        </div>
                                                        {auth.user?.id === answer.user.id && (
                                                            <div className="flex gap-2">
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    onClick={() => startEditAnswer(answer)}
                                                                >
                                                                    <Edit className="h-4 w-4" />
                                                                </Button>
                                                                <AlertDialog>
                                                                    <AlertDialogTrigger asChild>
                                                                        <Button variant="ghost" size="sm">
                                                                            <Trash2 className="h-4 w-4" />
                                                                        </Button>
                                                                    </AlertDialogTrigger>
                                                                    <AlertDialogContent>
                                                                        <AlertDialogHeader>
                                                                            <AlertDialogTitle>Hapus Jawaban?</AlertDialogTitle>
                                                                            <AlertDialogDescription>
                                                                                Jawaban ini akan dihapus secara permanen.
                                                                            </AlertDialogDescription>
                                                                        </AlertDialogHeader>
                                                                        <AlertDialogFooter>
                                                                            <AlertDialogCancel>Batal</AlertDialogCancel>
                                                                            <AlertDialogAction onClick={() => handleDeleteAnswer(answer.id)}>
                                                                                Hapus
                                                                            </AlertDialogAction>
                                                                        </AlertDialogFooter>
                                                                    </AlertDialogContent>
                                                                </AlertDialog>
                                                            </div>
                                                        )}
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Answer Form */}
                <Card>
                    <CardHeader>
                        <CardTitle>Tulis Jawaban</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmitAnswer} className="space-y-4">
                            <RichTextEditor
                                value={answerForm.data.body}
                                onChange={(value) => answerForm.setData('body', value)}
                                placeholder="Tulis jawabanmu di sini. Kamu bisa menggunakan markdown, code block, dan LaTeX..."
                                minHeight="150px"
                                error={answerForm.errors.body}
                            />
                            <Button type="submit" disabled={answerForm.processing}>
                                Kirim Jawaban
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
