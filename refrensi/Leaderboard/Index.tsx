import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, usePage } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/Components/ui/avatar';
import { Trophy, Medal, Star } from 'lucide-react';

export default function Leaderboard({ topUsers, userRank, currentUserPoints, currentUserBadge }: any) {
    const { auth } = usePage().props as any;

    // Defensive check
    if (!auth?.user) {
        return (
            <div className="p-8 text-center text-red-500">Error: User data missing. Please login again.</div>
        );
    }

    const safeTopUsers = Array.isArray(topUsers) ? topUsers : [];

    const getRankIcon = (index: number) => {
        if (index === 0) return <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />;
        if (index === 1) return <Medal className="w-6 h-6 text-gray-400 fill-gray-400" />;
        if (index === 2) return <Medal className="w-6 h-6 text-amber-700 fill-amber-700" />;
        return <span className="text-lg font-bold w-6 text-center text-muted-foreground">{index + 1}</span>;
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Leaderboard" />

            <div className="container px-4 py-8 mx-auto max-w-4xl">
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-500 to-amber-600 bg-clip-text text-transparent">
                            Hall of Fame
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Peringkat kontributor terbaik komunitas Faraday
                        </p>
                    </div>

                    {/* User Stats Card */}
                    <Card className="w-full md:w-auto min-w-[300px] border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-900">
                        <CardContent className="flex items-center gap-4 p-4">
                            <div className="flex flex-col items-center">
                                <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Rank</span>
                                <span className="text-2xl font-bold text-amber-600">#{userRank}</span>
                            </div>
                            <div className="h-10 w-px bg-amber-200 dark:bg-amber-800"></div>
                            <div className="flex-1">
                                <div className="font-semibold">{auth.user.name}</div>
                                <div className="text-sm text-muted-foreground flex items-center gap-2">
                                    <Trophy className="w-3 h-3 text-yellow-500" />
                                    {currentUserPoints} Poin
                                </div>
                            </div>
                            {currentUserBadge && (
                                <div className="flex flex-col items-center" title={currentUserBadge.name || 'Badge'}>
                                    {currentUserBadge.icon_path && (
                                        <img
                                            src={`/storage/${currentUserBadge.icon_path}`}
                                            className="w-10 h-10 object-contain drop-shadow-md"
                                            alt={currentUserBadge.name}
                                            onError={(e) => { e.currentTarget.style.display = 'none' }}
                                        />
                                    )}
                                    <span
                                        className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full mt-1 text-white shadow-sm"
                                        style={{ backgroundColor: currentUserBadge.color || '#666' }}
                                    >
                                        {currentUserBadge.name || 'Badge'}
                                    </span>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Trophy className="w-5 h-5 text-yellow-500" />
                            Top 100 Contributors
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y divide-border">
                            {safeTopUsers.map((user: any, index: number) => (
                                <div
                                    key={user.id}
                                    className={`flex items-center p-4 transition-colors hover:bg-muted/50 ${user.id === auth.user.id ? 'bg-amber-50/50 dark:bg-amber-900/10' : ''}`}
                                >
                                    <div className="flex items-center justify-center w-12 mr-4">
                                        {getRankIcon(index)}
                                    </div>

                                    <Avatar className="h-10 w-10 border-2 border-background shadow-sm mr-4">
                                        <AvatarImage src={`/storage/${user.avatar}`} />
                                        <AvatarFallback>{user.name?.charAt(0) || 'U'}</AvatarFallback>
                                    </Avatar>

                                    <div className="flex-1 min-w-0 mr-4">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold truncate">
                                                {user.name}
                                                {user.id === auth.user.id && <span className="ml-2 text-xs text-muted-foreground">(Anda)</span>}
                                            </span>
                                            {user.badge && (
                                                <div
                                                    className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold text-white shadow-sm"
                                                    style={{ backgroundColor: user.badge.color || '#666' }}
                                                >
                                                    {user.badge.icon_path && (
                                                        <img src={`/storage/${user.badge.icon_path}`} className="w-3 h-3 mr-1 invert brightness-200" alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                                                    )}
                                                    {user.badge.name}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="text-right font-mono font-bold text-primary">
                                        {Number(user.total_points).toLocaleString()} pts
                                    </div>
                                </div>
                            ))}

                            {safeTopUsers.length === 0 && (
                                <div className="p-8 text-center text-muted-foreground">
                                    Belum ada data di leaderboard hari ini. Jadilah yang pertama!
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
