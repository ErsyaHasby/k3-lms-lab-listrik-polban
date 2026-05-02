import MainLayout from "@/Layouts/MainLayout";
import { Head, usePage, router, useForm, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Textarea } from "@/Components/ui/textarea";
import {
    Calendar, Eye, User as UserIcon, ThumbsUp, Flag
} from "lucide-react";
import { HelpfulButton, ReportButton } from "@/Components/HelpfulButton";
import { CommentItem } from "@/Components/CommentItem";

export default function Show({ article }: { article: any }) {
    const { auth } = usePage().props as any;

    // Comment Form
    const { data, setData, post, processing, reset } = useForm({
        content: '',
        parent_id: null
    });

    const submitComment = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/articles/${article.id}/comments`, {
            onSuccess: () => reset(),
            preserveScroll: true,
        });
    };

    const handleLike = () => {
        if (!auth.user) return alert("Silakan login untuk menyukai artikel");
        router.post('/reactions', {
            reactable_id: article.id,
            reactable_type: 'App\\Models\\Article',
            type: 'like'
        }, { preserveScroll: true });
    };

    // Get like count and user state
    const likes = (article.reactions || []).filter((r: any) => r.type === 'like').length;
    const userLiked = auth.user ? (article.reactions || []).some((r: any) => r.user_id === auth.user.id && r.type === 'like') : false;

    return (
        <MainLayout>
            <Head title={article.title} />

            {/* Hero Image */}
            <div className="relative h-[400px] w-full bg-muted">
                {article.featured_image && (
                    <img
                        src={`/storage/${article.featured_image}`}
                        alt={article.title}
                        className="w-full h-full object-cover"
                    />
                )}
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-8 md:p-16 text-white">
                    <div className="container mx-auto">
                        <div className="flex items-center gap-4 text-sm mb-4">
                            <span className="bg-primary px-3 py-1 rounded-full">{article.category?.name || 'General'}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(article.published_at).toLocaleDateString()}</span>
                            <span className="flex items-center gap-1"><UserIcon className="w-4 h-4" /> {article.author?.name}</span>
                            <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {article.views} views</span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold max-w-4xl">{article.title}</h1>
                    </div>
                </div>
            </div>

            <article className="container mx-auto px-4 py-12 max-w-4xl">
                {/* Content */}
                <div
                    className="prose prose-lg dark:prose-invert max-w-none mb-12"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />

                <div className="border-t pt-8">
                    {/* Reactions - Like Only + Report */}
                    <div className="flex items-center justify-between mb-8 p-4 bg-muted/30 rounded-lg border">
                        <div className="flex items-center gap-4">
                            <span className="font-medium text-muted-foreground">Apakah artikel ini membantu?</span>
                            <Button
                                variant={userLiked ? "default" : "outline"}
                                size="sm"
                                onClick={handleLike}
                                disabled={!auth.user}
                                className={userLiked ? "bg-green-600 hover:bg-green-700 gap-2" : "gap-2"}
                            >
                                <ThumbsUp className={`w-4 h-4 ${userLiked ? 'fill-current' : ''}`} />
                                Ya, Membantu {likes > 0 && `(${likes})`}
                            </Button>
                        </div>
                        <ReportButton reportableType="article" reportableId={article.id} />
                    </div>

                    {/* Comments */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold">Komentar ({article.root_comments?.length || 0})</h3>

                        {/* New Comment Form */}
                        {auth.user ? (
                            <form onSubmit={submitComment} className="space-y-4">
                                <Textarea
                                    value={data.content}
                                    onChange={e => setData('content', e.target.value)}
                                    placeholder="Tulis komentar Anda..."
                                    className="min-h-[100px]"
                                />
                                <Button type="submit" disabled={processing}>Kirim Komentar</Button>
                            </form>
                        ) : (
                            <div className="p-4 bg-muted rounded-lg text-center">
                                Silakan <Link href="/login" className="text-primary hover:underline">login</Link> untuk meninggalkan komentar.
                            </div>
                        )}

                        {/* Comment List */}
                        <div className="space-y-6">
                            {article.root_comments?.map((comment: any) => (
                                <CommentItem key={comment.id} comment={comment} articleId={article.id} />
                            ))}
                            {(!article.root_comments || article.root_comments.length === 0) && (
                                <p className="text-muted-foreground text-center py-4">Belum ada komentar. Jadilah yang pertama!</p>
                            )}
                        </div>
                    </div>
                </div>
            </article>
        </MainLayout>
    );
}
