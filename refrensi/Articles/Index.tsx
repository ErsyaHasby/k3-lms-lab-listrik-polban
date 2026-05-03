import MainLayout from "@/Layouts/MainLayout";
import { Head, Link } from "@inertiajs/react";
import { Card, CardContent } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Calendar, ArrowRight, Eye } from "lucide-react";
import Pagination from "@/Components/Pagination";

export default function Index({ articles }: { articles: any }) {
    const articleList = articles.data;

    return (
        <MainLayout>
            <Head title="Articles" />
            <div className="pt-24 pb-12 bg-muted/10 min-h-screen">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            All <span className="text-gradient">Articles</span>
                        </h1>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Explore our latest news, technology updates, and activities.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {articleList.length > 0 ? (
                            articleList.map((article: any, index: number) => (
                                <Link href={`/articles/${article.slug}`} key={article.id} className="block group">
                                    <Card className="overflow-hidden shadow-card hover-lift h-full flex flex-col transition-all duration-300">
                                        <div className="relative overflow-hidden h-48">
                                            <img
                                                src={article.featured_image ? `/storage/${article.featured_image}` : '/images/default-article.jpg'}
                                                alt={article.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).src = 'https://placehold.co/600x400?text=No+Image';
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        </div>
                                        <CardContent className="p-6 flex-1 flex flex-col">
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                                    {article.category?.name || 'General'}
                                                </span>
                                                <Calendar className="h-4 w-4 ml-auto" />
                                                <span>{new Date(article.published_at).toLocaleDateString()}</span>
                                            </div>
                                            <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                                                {article.title}
                                            </h3>
                                            <p className="text-foreground/80 mb-4 line-clamp-3 text-sm">
                                                {article.content.replace(/<[^>]+>/g, '').substring(0, 100)}...
                                            </p>
                                            <div className="mt-auto pt-2 flex items-center justify-between">
                                                <span className="inline-flex items-center text-primary font-semibold text-sm group-hover:underline">
                                                    Read More
                                                    <ArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
                                                </span>
                                                <div className="text-muted-foreground text-xs flex items-center gap-1">
                                                    <Eye className="w-3 h-3" /> {article.views}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 text-muted-foreground">
                                No articles found.
                            </div>
                        )}
                    </div>

                    <Pagination links={articles.links} />
                </div>
            </div>
        </MainLayout>
    );
}
