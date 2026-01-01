import { Tables } from "@/integrations/supabase/types";
import { Trophy } from "lucide-react";

interface FinalMatchProps {
    team1: Tables<"teams"> | null;
    team2: Tables<"teams"> | null;
    score1: number | null;
    score2: number | null;
    matchId: string;
    round: 'roundOf16' | 'quarterFinals' | 'semiFinals' | 'final';
    predictedWinner?: Tables<"teams">;
    onPredict: (winner: Tables<"teams">) => void;
    onScore1Change: (score: number) => void;
    onScore2Change: (score: number) => void;
}

export const FinalMatch = ({
    team1,
    team2,
    score1,
    score2,
    onPredict,
    onScore1Change,
    onScore2Change,
    predictedWinner
}: FinalMatchProps) => {
    const handleTeamClick = (team: Tables<"teams"> | null) => {
        if (team) {
            onPredict(team);
        }
    };

    return (
        <div className="relative group">
            {/* Animated Glow Halo */}
            <div className="absolute -inset-4 bg-gradient-to-r from-saffron/10 via-emerald-500/10 to-saffron/10 rounded-[40px] blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />

            {/* Premium Glass Card */}
            <div className="relative bg-white/5 backdrop-blur-2xl p-6 sm:p-10 rounded-[32px] sm:rounded-[48px] border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] overflow-hidden">

                {/* Visual Flair */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-saffron/5 blur-3xl rounded-full -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 blur-3xl rounded-full -ml-16 -mb-16" />

                {/* Header */}
                <div className="text-center mb-8 sm:mb-12">
                    <div className="inline-flex flex-col items-center gap-4">
                        <div className="relative">
                            <div className="absolute -inset-4 bg-saffron/10 blur-xl rounded-full animate-pulse" />
                            <Trophy className="w-10 h-10 sm:w-14 sm:h-14 text-saffron relative z-10 drop-shadow-[0_0_10px_rgba(245,158,11,0.4)]" strokeWidth={1.5} />
                        </div>
                        <h3 className="font-black text-2xl sm:text-4xl uppercase tracking-[0.3em] text-white drop-shadow-lg">
                            GRAND <span className="text-saffron">FINALE</span>
                        </h3>
                    </div>
                </div>

                {/* Match Container */}
                <div className="grid grid-cols-1 gap-4 sm:gap-6 relative z-10">
                    {/* Team 1 */}
                    <div
                        onClick={() => handleTeamClick(team1)}
                        className={`
                            relative p-5 sm:p-7 rounded-3xl cursor-pointer transition-all duration-500
                            border-2 group/team
                            ${predictedWinner?.id === team1?.id
                                ? 'bg-white/10 border-saffron shadow-[0_0_30px_rgba(245,158,11,0.2)]'
                                : 'bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10'
                            }
                        `}
                    >
                        <div className="flex items-center justify-between gap-4 sm:gap-8">
                            <div className="flex items-center gap-4 sm:gap-6 flex-1">
                                {team1?.flag_url && (
                                    <div className="relative">
                                        <img
                                            src={team1.flag_url}
                                            alt={team1.name}
                                            className="w-16 h-11 sm:w-24 sm:h-16 object-cover rounded-xl shadow-lg border border-slate-200 group-hover/team:scale-105 transition-transform duration-500"
                                        />
                                        {predictedWinner?.id === team1?.id && (
                                            <div className="absolute -top-3 -right-3 bg-saffron rounded-full p-2 shadow-lg animate-bounce-slow">
                                                <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                                            </div>
                                        )}
                                    </div>
                                )}
                                <div className="flex flex-col">
                                    <span className={`font-black text-2xl sm:text-4xl uppercase tracking-tighter ${predictedWinner?.id === team1?.id ? 'text-white' : 'text-white/60'}`}>
                                        {team1?.code || "TBD"}
                                    </span>
                                    <span className="text-xs sm:text-sm text-white/40 uppercase tracking-[0.2em] font-bold mt-1">
                                        {team1?.name || "À déterminer"}
                                    </span>
                                </div>
                            </div>

                            <input
                                type="number"
                                min="0"
                                value={score1 ?? ""}
                                onChange={(e) => onScore1Change(parseInt(e.target.value) || 0)}
                                onClick={(e) => e.stopPropagation()}
                                placeholder="0"
                                className="w-20 h-16 sm:w-28 sm:h-24 text-center text-4xl sm:text-6xl font-black bg-white/10 border-2 border-white/10 rounded-2xl sm:rounded-3xl text-white placeholder-white/10 focus:outline-none focus:border-saffron focus:ring-4 focus:ring-saffron/20 transition-all duration-300"
                                disabled={!team1}
                            />
                        </div>
                    </div>

                    {/* VS Divider */}
                    <div className="flex items-center justify-center -my-2">
                        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent flex-1" />
                        <span className="px-6 text-sm sm:text-lg text-white/20 uppercase tracking-[0.5em] font-black">
                            VS
                        </span>
                        <div className="h-[2px] w-full bg-gradient-to-l from-transparent via-white/10 to-transparent flex-1" />
                    </div>

                    {/* Team 2 */}
                    <div
                        onClick={() => handleTeamClick(team2)}
                        className={`
                            relative p-5 sm:p-7 rounded-3xl cursor-pointer transition-all duration-500
                            border-2 group/team
                            ${predictedWinner?.id === team2?.id
                                ? 'bg-white/10 border-saffron shadow-[0_0_30px_rgba(245,158,11,0.2)]'
                                : 'bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10'
                            }
                        `}
                    >
                        <div className="flex items-center justify-between gap-4 sm:gap-8">
                            <div className="flex items-center gap-4 sm:gap-6 flex-1">
                                {team2?.flag_url && (
                                    <div className="relative">
                                        <img
                                            src={team2.flag_url}
                                            alt={team2.name}
                                            className="w-16 h-11 sm:w-24 sm:h-16 object-cover rounded-xl shadow-lg border border-slate-200 group-hover/team:scale-105 transition-transform duration-500"
                                        />
                                        {predictedWinner?.id === team2?.id && (
                                            <div className="absolute -top-3 -right-3 bg-saffron rounded-full p-2 shadow-lg animate-bounce-slow">
                                                <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                                            </div>
                                        )}
                                    </div>
                                )}
                                <div className="flex flex-col">
                                    <span className={`font-black text-2xl sm:text-4xl uppercase tracking-tighter ${predictedWinner?.id === team2?.id ? 'text-white' : 'text-white/60'}`}>
                                        {team2?.code || "TBD"}
                                    </span>
                                    <span className="text-xs sm:text-sm text-white/40 uppercase tracking-[0.2em] font-bold mt-1">
                                        {team2?.name || "À déterminer"}
                                    </span>
                                </div>
                            </div>

                            <input
                                type="number"
                                min="0"
                                value={score2 ?? ""}
                                onChange={(e) => onScore2Change(parseInt(e.target.value) || 0)}
                                onClick={(e) => e.stopPropagation()}
                                placeholder="0"
                                className="w-20 h-16 sm:w-28 sm:h-24 text-center text-4xl sm:text-6xl font-black bg-white/10 border-2 border-white/10 rounded-2xl sm:rounded-3xl text-white placeholder-white/10 focus:outline-none focus:border-saffron focus:ring-4 focus:ring-saffron/20 transition-all duration-300"
                                disabled={!team2}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

