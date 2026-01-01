import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Trophy, Medal, User, Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface LeaderboardEntry {
    user_id: string;
    full_name: string | null;
    avatar_url: string | null;
    score: number;
    is_winner: boolean;
    predicted_champion: string | null;
}

// Global state to prevent re-fetching if table is missing (persists across re-mounts)
let isLeaderboardTableMissing = false;

export const Leaderboard = () => {
    const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            if (isLeaderboardTableMissing) {
                setLoading(false);
                return true; // Stop polling
            }

            const { data, error } = await supabase
                .from('leaderboard' as any)
                .select('*')
                .limit(10);

            if (error) {
                // If table is missing (404/PGRST205), stop polling to avoid spam
                const isTableMissing =
                    error.code === 'PGRST205' ||
                    error.code === '42P01' ||
                    error.message?.includes('schema cache') ||
                    error.message?.includes('Could not find the table');

                if (isTableMissing) {
                    console.log('Leaderboard table missing. Updates disabled.');
                    isLeaderboardTableMissing = true;
                    setLoading(false);
                    return true;
                }
                console.error('Error fetching leaderboard:', error);
            } else {
                setEntries((data as any) || []);
            }
            setLoading(false);
            return false;
        };

        fetchLeaderboard().then(shouldStop => {
            if (!shouldStop) {
                const interval = setInterval(async () => {
                    const stop = await fetchLeaderboard();
                    if (stop) clearInterval(interval);
                }, 30000);

                // Store interval for cleanup
                return () => clearInterval(interval);
            }
        });

    }, []);

    if (loading) {
        return (
            <div className="flex justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
        );
    }

    return (
        <div className="bg-[#020617]/80 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
            <div className="bg-white/5 border-b border-white/10 px-8 py-6 flex items-center justify-between">
                <h2 className="text-2xl font-black text-white flex items-center gap-3 uppercase tracking-tighter">
                    <Trophy className="w-6 h-6 text-saffron drop-shadow-[0_0_10px_rgba(245,158,11,0.4)]" />
                    Classement
                </h2>
                <div className="flex flex-col items-end">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/60 mb-1">
                        Saison 2025
                    </span>
                    <span className="text-[10px] font-black text-saffron uppercase tracking-widest bg-saffron/10 px-3 py-1 rounded-full">
                        Top 10 Leaders
                    </span>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5">
                            <th className="px-8 py-4 text-[10px] font-black text-white/60 uppercase tracking-[0.4em]">Rang</th>
                            <th className="px-8 py-4 text-[10px] font-black text-white/60 uppercase tracking-[0.4em]">Utilisateur</th>
                            <th className="px-8 py-4 text-[10px] font-black text-white/60 uppercase tracking-[0.4em]">Champion</th>
                            <th className="px-8 py-4 text-[10px] font-black text-white/60 uppercase tracking-[0.4em] text-right">Points</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {entries.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-8 py-16 text-center">
                                    <div className="flex flex-col items-center gap-4 opacity-20">
                                        <Trophy className="w-12 h-12 text-white" />
                                        <p className="text-white font-black uppercase tracking-[0.3em]">Aucune Graine de Champion</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            entries.map((entry, index) => (
                                <tr key={entry.user_id} className="hover:bg-white/5 transition-all duration-300 group">
                                    <td className="px-8 py-4">
                                        <div className={`flex items-center justify-center w-10 h-10 rounded-xl font-black text-lg transition-all
                                            ${index === 0 ? 'bg-saffron text-navy shadow-[0_0_20px_rgba(245,158,11,0.4)] rotate-3' :
                                                index === 1 ? 'bg-slate-400 text-navy' :
                                                    index === 2 ? 'bg-amber-700 text-white' :
                                                        'bg-white/10 text-white/80'}
                                        `}>
                                            {index + 1}
                                        </div>
                                    </td>
                                    <td className="px-8 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="relative">
                                                <Avatar className="h-12 w-12 border-2 border-white/10 group-hover:border-saffron/30 transition-colors">
                                                    <AvatarImage src={entry.avatar_url || ''} />
                                                    <AvatarFallback className="bg-white/5">
                                                        <User className="w-6 h-6 text-white/20" />
                                                    </AvatarFallback>
                                                </Avatar>
                                                {index === 0 && (
                                                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-saffron rounded-full border-2 border-[#020617] flex items-center justify-center">
                                                        <Star className="w-3 h-3 text-navy fill-current" />
                                                    </div>
                                                )}
                                            </div>
                                            <span className="font-bold text-white text-lg tracking-tight group-hover:text-saffron transition-colors">
                                                {entry.full_name || 'Anonyme'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-4">
                                        {entry.predicted_champion ? (
                                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-saffron/30 border border-saffron/60 rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                                                <span className="text-sm font-black text-white uppercase tracking-widest drop-shadow-[0_2_4px_rgba(0,0,0,0.5)]">
                                                    {entry.predicted_champion}
                                                </span>
                                            </div>
                                        ) : (
                                            <span className="text-white/10 font-black tracking-widest italic">—</span>
                                        )}
                                    </td>
                                    <td className="px-8 py-4 text-right">
                                        <div className="flex flex-col items-end">
                                            <span className="text-2xl font-black text-saffron drop-shadow-[0_0_10px_rgba(245,158,11,0.3)]">
                                                {entry.score}
                                            </span>
                                            <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
                                                Points Cumulés
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="px-8 py-6 bg-white/5 border-t border-white/10 flex items-center justify-center">
                <p className="text-[10px] text-white/40 uppercase tracking-[0.5em] font-black">
                    Mise à jour en temps réel • CAN 2025
                </p>
            </div>
        </div>
    );
};
