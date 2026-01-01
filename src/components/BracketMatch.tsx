import { Tables } from "@/integrations/supabase/types";

interface BracketMatchProps {
  team1?: Tables<"teams"> | null;
  team2?: Tables<"teams"> | null;
  score1?: number | null;
  score2?: number | null;
  isWinner1?: boolean;
  isWinner2?: boolean;
  onScore1Change?: (score: number) => void;
  onScore2Change?: (score: number) => void;
  onTeam1Click?: () => void;
  onTeam2Click?: () => void;
  isPredicted1?: boolean;
  isPredicted2?: boolean;
}

export const BracketMatch = ({
  team1,
  team2,
  score1,
  score2,
  isWinner1,
  isWinner2,
  onScore1Change,
  onScore2Change,
  onTeam1Click,
  onTeam2Click,
  isPredicted1,
  isPredicted2
}: BracketMatchProps) => {
  return (
    <div className="group relative bg-white/5 backdrop-blur-xl min-w-[220px] sm:min-w-[260px] md:min-w-[280px] rounded-2xl border border-white/10 shadow-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:border-saffron/30 hover:shadow-saffron/5">
      {/* Dynamic Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-saffron/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Team 1 */}
      <div
        className={`relative flex items-center gap-3 px-4 py-4 transition-all duration-300 ${isPredicted1 ? 'bg-white/10' : ''
          } ${onTeam1Click ? 'cursor-pointer hover:bg-white/5' : ''}`}
        onClick={onTeam1Click}
      >
        {team1 ? (
          <>
            <div className="relative group/flag">
              <img
                src={team1.flag_url || ''}
                alt={team1.name}
                className="w-12 h-8 object-cover rounded shadow-sm border border-white/10 transition-transform duration-300 group-hover/flag:scale-110"
              />
              {isPredicted1 && (
                <div className="absolute -inset-1.5 border-2 border-saffron/30 rounded-lg animate-pulse" />
              )}
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <span className={`font-black text-lg tracking-tight leading-none ${isPredicted1 ? 'text-white' : 'text-white/80'
                }`}>
                {team1.code}
              </span>
              <span className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold truncate mt-1">
                {team1.name}
              </span>
            </div>
            {onScore1Change ? (
              <input
                type="number"
                min="0"
                value={score1 ?? 0}
                onChange={(e) => {
                  e.stopPropagation();
                  onScore1Change(parseInt(e.target.value) || 0);
                }}
                onClick={(e) => e.stopPropagation()}
                className="w-12 h-10 bg-white/5 border border-white/10 rounded-xl text-center font-black text-lg text-white focus:outline-none focus:ring-2 focus:ring-saffron/20 focus:border-saffron/50 transition-all shadow-inner"
              />
            ) : (
              <span className={`font-black text-xl ${isWinner1 ? 'text-saffron drop-shadow-[0_0_10px_rgba(245,158,11,0.4)]' : 'text-white/20'
                }`}>
                {score1 ?? 0}
              </span>
            )}
          </>
        ) : (
          <div className="flex items-center justify-center flex-1 py-2">
            <span className="text-[10px] text-white/10 uppercase tracking-[0.3em] font-black">TBD</span>
          </div>
        )}
      </div>

      {/* Modern Divider */}
      <div className="relative h-px w-full bg-white/5" />

      {/* Team 2 */}
      <div
        className={`relative flex items-center gap-3 px-4 py-4 transition-all duration-300 ${isPredicted2 ? 'bg-white/10' : ''
          } ${onTeam2Click ? 'cursor-pointer hover:bg-white/5' : ''}`}
        onClick={onTeam2Click}
      >
        {team2 ? (
          <>
            <div className="relative group/flag">
              <img
                src={team2.flag_url || ''}
                alt={team2.name}
                className="w-12 h-8 object-cover rounded shadow-sm border border-white/10 transition-transform duration-300 group-hover/flag:scale-110"
              />
              {isPredicted2 && (
                <div className="absolute -inset-1.5 border-2 border-saffron/30 rounded-lg animate-pulse" />
              )}
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <span className={`font-black text-lg tracking-tight leading-none ${isPredicted2 ? 'text-white' : 'text-white/80'
                }`}>
                {team2.code}
              </span>
              <span className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold truncate mt-1">
                {team2.name}
              </span>
            </div>
            {onScore2Change ? (
              <input
                type="number"
                min="0"
                value={score2 ?? 0}
                onChange={(e) => {
                  e.stopPropagation();
                  onScore2Change(parseInt(e.target.value) || 0);
                }}
                onClick={(e) => e.stopPropagation()}
                className="w-12 h-10 bg-white/5 border border-white/10 rounded-xl text-center font-black text-lg text-white focus:outline-none focus:ring-2 focus:ring-saffron/20 focus:border-saffron/50 transition-all shadow-inner"
              />
            ) : (
              <span className={`font-black text-xl ${isWinner2 ? 'text-saffron drop-shadow-[0_0_10px_rgba(245,158,11,0.4)]' : 'text-white/20'
                }`}>
                {score2 ?? 0}
              </span>
            )}
          </>
        ) : (
          <div className="flex items-center justify-center flex-1 py-2">
            <span className="text-[10px] text-white/10 uppercase tracking-[0.3em] font-black">TBD</span>
          </div>
        )}
      </div>
    </div>
  );
};


