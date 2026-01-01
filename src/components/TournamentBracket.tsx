import { Trophy } from "lucide-react";
import { InteractiveBracketMatch } from "../pages/InteractiveBracketMatch";
import { FinalMatch } from "./FinalMatch";
import { Tables } from "@/integrations/supabase/types";
import { useContext, useRef, useEffect, useState } from "react";
import { PredictionContext } from "../contexts/PredictionContext";

interface TournamentBracketProps {
  teams: Tables<"teams">[];
}

export const TournamentBracket = ({ teams }: TournamentBracketProps) => {
  // Scale logic to fit screen
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && contentRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const containerHeight = window.innerHeight - 200; // Account for header and padding

        // Base width of the bracket content (approx 2000px to fit R16)
        const contentWidth = 3000; // Increased from 2400 to fit even wider cards (360px)
        const contentHeight = 1400;

        // Calculate scale needed to fit width
        const widthScale = containerWidth / contentWidth;
        // Calculate scale needed to fit height (optional, but good for large screens)
        const heightScale = containerHeight / contentHeight;

        // Use width-based scale with a safer range
        if (containerWidth > 0) {
          // Allow smaller scale on mobile (down to 0.3)
          const newScale = Math.max(Math.min(widthScale, 1.2), containerWidth < 768 ? 0.3 : 0.5);
          setScale(newScale);
        }
      }
    };

    // Initial calculation
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fallback data for teams that might be missing from Supabase due to RLS
  const fallbackTeams: Record<string, Partial<Tables<"teams">>> = {
    MAR: { name: "Morocco", code: "MAR", flag_url: "https://flagcdn.com/w80/ma.png", group_name: "A" },
    SEN: { name: "Senegal", code: "SEN", flag_url: "https://flagcdn.com/w80/sn.png", group_name: "A" },
    EGY: { name: "Egypt", code: "EGY", flag_url: "https://flagcdn.com/w80/eg.png", group_name: "A" },
    CIV: { name: "Ivory Coast", code: "CIV", flag_url: "https://flagcdn.com/w80/ci.png", group_name: "A" },
    NGA: { name: "Nigeria", code: "NGA", flag_url: "https://flagcdn.com/w80/ng.png", group_name: "B" },
    ZAF: { name: "South Africa", code: "ZAF", flag_url: "https://flagcdn.com/w80/za.png", group_name: "B" },
    ALG: { name: "Algeria", code: "ALG", flag_url: "https://flagcdn.com/w80/dz.png", group_name: "B" },
    CMR: { name: "Cameroon", code: "CMR", flag_url: "https://flagcdn.com/w80/cm.png", group_name: "B" },
    MLI: { name: "Mali", code: "MLI", flag_url: "https://flagcdn.com/w80/ml.png", group_name: "C" },
    TUN: { name: "Tunisia", code: "TUN", flag_url: "https://flagcdn.com/w80/tn.png", group_name: "C" },
    COD: { name: "DR Congo", code: "COD", flag_url: "https://flagcdn.com/w80/cd.png", group_name: "C" },
    BFA: { name: "Burkina Faso", code: "BFA", flag_url: "https://flagcdn.com/w80/bf.png", group_name: "C" },
    SUD: { name: "Sudan", code: "SUD", flag_url: "https://flagcdn.com/w80/sd.png", group_name: "D" },
    BEN: { name: "Benin", code: "BEN", flag_url: "https://flagcdn.com/w80/bj.png", group_name: "D" },
    TAN: { name: "Tanzania", code: "TAN", flag_url: "https://flagcdn.com/w80/tz.png", group_name: "D" },
    MOZ: { name: "Mozambique", code: "MOZ", flag_url: "https://flagcdn.com/w80/mz.png", group_name: "D" },
  };

  // Helper to get team by code
  const getTeam = (code: string) => {
    const dbTeam = teams.find(t => t.code === code);
    if (dbTeam) return dbTeam;

    // Use fallback if not found in database
    const fallback = fallbackTeams[code];
    if (fallback) {
      return {
        id: `fallback-${code}`,
        created_at: new Date().toISOString(),
        name: fallback.name || code,
        code: fallback.code || code,
        flag_url: fallback.flag_url || null,
        group_name: fallback.group_name || "",
        points: 0,
        goal_difference: 0
      } as Tables<"teams">;
    }

    return null;
  };

  // Round of 16 pairings from the user's latest image
  const roundOf16 = [
    // Left Bracket
    { team1: getTeam("MLI"), team2: getTeam("TUN"), score1: null, score2: null }, // Match 1
    { team1: getTeam("SEN"), team2: getTeam("SUD"), score1: null, score2: null }, // Match 2
    { team1: getTeam("EGY"), team2: getTeam("BEN"), score1: null, score2: null }, // Match 3
    { team1: getTeam("CIV"), team2: getTeam("BFA"), score1: null, score2: null }, // Match 4
    // Right Bracket
    { team1: getTeam("ZAF"), team2: getTeam("CMR"), score1: null, score2: null }, // Match 5
    { team1: getTeam("MAR"), team2: getTeam("TAN"), score1: null, score2: null }, // Match 6
    { team1: getTeam("ALG"), team2: getTeam("COD"), score1: null, score2: null }, // Match 7
    { team1: getTeam("NGA"), team2: getTeam("MOZ"), score1: null, score2: null }, // Match 8
  ];

  const predictionContext = useContext(PredictionContext);
  if (!predictionContext) return null;

  const { predictions, setPrediction, setScore, getWinner } = predictionContext;

  const qfTeams = [
    { team1: getWinner("r16-0", roundOf16[0].team1, roundOf16[0].team2), team2: getWinner("r16-1", roundOf16[1].team1, roundOf16[1].team2) },
    { team1: getWinner("r16-2", roundOf16[2].team1, roundOf16[2].team2), team2: getWinner("r16-3", roundOf16[3].team1, roundOf16[3].team2) },
    { team1: getWinner("r16-4", roundOf16[4].team1, roundOf16[4].team2), team2: getWinner("r16-5", roundOf16[5].team1, roundOf16[5].team2) },
    { team1: getWinner("r16-6", roundOf16[6].team1, roundOf16[6].team2), team2: getWinner("r16-7", roundOf16[7].team1, roundOf16[7].team2) },
  ];

  const sfTeams = [
    { team1: getWinner("qf-0", qfTeams[0].team1, qfTeams[0].team2), team2: getWinner("qf-1", qfTeams[1].team1, qfTeams[1].team2) },
    { team1: getWinner("qf-2", qfTeams[2].team1, qfTeams[2].team2), team2: getWinner("qf-3", qfTeams[3].team1, qfTeams[3].team2) },
  ];

  const finalTeams = {
    team1: getWinner("sf-0", sfTeams[0].team1, sfTeams[0].team2),
    team2: getWinner("sf-1", sfTeams[1].team1, sfTeams[1].team2)
  };

  const champion = getWinner("final", finalTeams.team1, finalTeams.team2);

  const getMatchData = (id: string, round: 'roundOf16' | 'quarterFinals' | 'semiFinals' | 'final', team1: Tables<"teams"> | null, team2: Tables<"teams"> | null) => {
    const match = predictions[id];
    return {
      team1,
      team2,
      score1: match?.score1 ?? null,
      score2: match?.score2 ?? null,
      matchId: id,
      round,
      predictedWinner: match?.predictedWinner,
      onPredict: (winner: Tables<"teams">) => setPrediction(id, winner),
      onScore1Change: (score: number) => setScore(id, score, match?.score2 ?? null),
      onScore2Change: (score: number) => setScore(id, match?.score1 ?? null, score),
    };
  };

  return (
    <div ref={containerRef} className="w-full min-h-[900px] overflow-hidden flex justify-center py-20 relative bg-[#020617]">
      {/* Immersive Background Effects */}
      <div className="absolute inset-0 zellige-pattern opacity-10 pointer-events-none" />

      {/* Floating Modern Orbs for Depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-saffron/10 blur-[150px] rounded-full animate-float" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-transparent via-[#020617]/50 to-[#020617]" />

      <div
        ref={contentRef}
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
          width: '2400px', // Adjusted for extra breathing room
          height: `${1400 * scale}px`
        }}
        className="pb-20 origin-top relative z-10"
      >
        <div className="px-8">
          {/* Enhanced Header Section */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 mb-4 shadow-2xl backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-saffron animate-pulse" />
              <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-black">Tableau Éliminatoire</span>
            </div>
            <h2 className="text-7xl font-black text-white mb-4 uppercase tracking-tighter drop-shadow-2xl">
              LA QUÊTE DU <span className="text-saffron text-glow-saffron">TRÔNE</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-saffron to-transparent mx-auto" />
          </div>

          {/* Bracket Container with Modern Connectors */}
          <div className="flex items-center justify-center gap-12">
            {/* Left Side - Round of 16 */}
            <div className="flex flex-col gap-6">
              <div className="text-center mb-4">
                <span className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-black">1/8 Finale</span>
              </div>
              <div className="flex flex-col gap-8">
                {roundOf16.slice(0, 4).map((match, i) => (
                  <div key={`l16-${i}`} className="relative">
                    <InteractiveBracketMatch {...getMatchData(`r16-${i}`, 'roundOf16', match.team1, match.team2)} />
                  </div>
                ))}
              </div>
            </div>

            {/* Left Side Connectors */}
            <div className="relative w-24 h-[900px]">
              <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                {[0, 1].map((i) => (
                  <path
                    key={`l-conn-${i}`}
                    d={`M 0 ${124 + i * 448} C 48 ${124 + i * 448}, 48 ${236 + i * 224}, 96 ${236 + i * 224}`}
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="3"
                    className="drop-shadow-[0_0_8px_rgba(245,158,11,0.2)]"
                  />
                ))}
              </svg>
            </div>

            {/* Left Quarter Finals */}
            <div className="flex flex-col gap-6">
              <div className="text-center mb-4">
                <span className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-black">Quarts</span>
              </div>
              <div className="flex flex-col gap-[124px]">
                {qfTeams.slice(0, 2).map((match, i) => (
                  <InteractiveBracketMatch
                    key={`qf-l-${i}`}
                    {...getMatchData(`qf-${i}`, 'quarterFinals', match.team1, match.team2)}
                  />
                ))}
              </div>
            </div>

            {/* Connectors Left to Semi */}
            <div className="relative w-24 h-[600px]">
              <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                <path
                  d="M 0 236 C 48 236, 48 348, 96 348M 0 460 C 48 460, 48 348, 96 348"
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Left Semi Final */}
            <div className="flex flex-col gap-6">
              <div className="text-center mb-4">
                <span className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-black">Demies</span>
              </div>
              <div className="mt-[112px]">
                <InteractiveBracketMatch
                  {...getMatchData('sf-0', 'semiFinals', sfTeams[0].team1, sfTeams[0].team2)}
                />
              </div>
            </div>

            {/* Final Section */}
            <div className="flex flex-col items-center gap-12 mx-12">
              {/* Champion Display - Ultra Premium */}
              {champion && (
                <div className="mb-4 relative z-20 animate-in fade-in zoom-in duration-1000">
                  <div className="relative flex flex-col items-center">
                    {/* Pulsing Trophy Aura */}
                    <div className="relative group cursor-pointer">
                      <div className="absolute -inset-8 bg-saffron/20 blur-[60px] rounded-full animate-pulse group-hover:bg-saffron/30 transition-colors duration-500" />
                      <div className="relative w-64 h-64 rounded-full border-2 border-white/10 flex items-center justify-center p-8 backdrop-blur-3xl bg-white/5 shadow-2xl">
                        <div className="absolute inset-2 border border-saffron/20 rounded-full animate-spin-slow" />
                        <Trophy className="w-32 h-32 text-saffron drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]" strokeWidth={1} />
                      </div>

                      {/* Floating Particles/Labels */}
                      <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        <div className="px-6 py-2 rounded-full bg-saffron text-navy text-xs font-black uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(245,158,11,0.4)]">
                          Vainqueur Suprême
                        </div>
                      </div>
                    </div>

                    {/* Champion Name with Glow */}
                    <div className="mt-12 text-center">
                      <p className="text-xs text-white/40 uppercase tracking-[0.5em] font-black mb-4">
                        Éternel Champion 2025
                      </p>
                      <h2 className="text-8xl font-black text-white uppercase tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                        {champion.name}
                      </h2>
                      <div className="mt-4 flex justify-center gap-2">
                        {[...Array(5)].map((_, i) => (
                          <Trophy key={i} className="w-4 h-4 text-saffron opacity-40" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Enhanced Final Match Component */}
              <div className="relative pt-12">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-12 bg-gradient-to-b from-saffron/30 to-transparent" />
                <FinalMatch
                  {...getMatchData('final', 'final', finalTeams.team1, finalTeams.team2)}
                />
              </div>
            </div>

            {/* Right Semi Final */}
            <div className="flex flex-col gap-6">
              <div className="text-center mb-4">
                <span className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-black">Demies</span>
              </div>
              <div className="mt-[112px]">
                <InteractiveBracketMatch
                  {...getMatchData('sf-1', 'semiFinals', sfTeams[1].team1, sfTeams[1].team2)}
                />
              </div>
            </div>

            {/* Connectors Right Segment */}
            <div className="relative w-24 h-[600px]">
              <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                <defs>
                  <linearGradient id="rightGrad" x1="100%" y1="0%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <path
                  d="M 96 236 C 48 236, 48 348, 0 348M 96 460 C 48 460, 48 348, 0 348"
                  fill="none"
                  stroke="url(#rightGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Right Quarter Finals */}
            <div className="flex flex-col gap-6">
              <div className="text-center mb-4">
                <span className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-black">Quarts</span>
              </div>
              <div className="flex flex-col gap-[124px]">
                {qfTeams.slice(2, 4).map((match, i) => (
                  <InteractiveBracketMatch
                    key={`qf-r-${i}`}
                    {...getMatchData(`qf-${i + 2}`, 'quarterFinals', match.team1, match.team2)}
                  />
                ))}
              </div>
            </div>

            {/* Connectors Right to R16 */}
            <div className="relative w-24 h-[900px]">
              <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                {[0, 1].map((i) => (
                  <path
                    key={`r-conn-${i}`}
                    d={`M 96 ${124 + i * 448} C 48 ${124 + i * 448}, 48 ${236 + i * 224}, 0 ${236 + i * 224}`}
                    fill="none"
                    stroke="url(#rightGrad)"
                    strokeWidth="3"
                    className="drop-shadow-[0_0_8px_rgba(245,158,11,0.2)]"
                  />
                ))}
              </svg>
            </div>

            {/* Right Side - Round of 16 */}
            <div className="flex flex-col gap-6">
              <div className="text-center mb-4">
                <span className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-black">1/8 Finale</span>
              </div>
              <div className="flex flex-col gap-8">
                {roundOf16.slice(4, 8).map((match, i) => (
                  <InteractiveBracketMatch key={`r16-${i + 4}`} {...getMatchData(`r16-${i + 4}`, 'roundOf16', match.team1, match.team2)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  );
};

