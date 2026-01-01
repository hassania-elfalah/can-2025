// file name: Bracket.tsx (updated)

import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/Header";
import { TournamentBracket } from "@/components/TournamentBracket";
import { PrizesSection } from "@/components/PrizesSection";
import { Leaderboard } from "@/components/Leaderboard";


import { Loader2, Save, LogIn, Shield } from "lucide-react";
import { useContext } from "react";
import { PredictionContext } from "@/contexts/PredictionContext";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "react-router-dom";


const Bracket = () => {
  const predictionContext = useContext(PredictionContext);
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: teams, isLoading, error: queryError, refetch } = useQuery({
    queryKey: ["teams"],
    queryFn: async () => {
      console.log('Bracket: Fetching teams from Supabase...');
      try {
        const { data, error } = await supabase
          .from("teams")
          .select("*")
          .order("name");
        if (error) {
          console.error('Bracket: Supabase error fetching teams:', error);
          throw error;
        }
        console.log('Bracket: Teams fetched successfully:', data?.length, 'teams found.');
        return data;
      } catch (err) {
        console.error('Bracket: Unexpected error in queryFn:', err);
        throw err;
      }
    },
    retry: 1,
  });

  if (!predictionContext) {
    return (
      <div className="flex flex-col h-screen items-center justify-center gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Initialisation du contexte...</p>
      </div>
    );
  }

  const { getPredictedChampion, savePredictions, isSaving } = predictionContext;
  const champion = getPredictedChampion();

  return (
    <div className="min-h-screen bg-transparent relative">
      <Header />


      {/* Premium Dark Hero Section */}
      <section className="relative py-24 md:py-32 bg-[#020617] overflow-hidden">
        {/* Immersive Background Effects */}
        <div className="absolute inset-0 zellige-pattern opacity-10 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-primary/20 to-transparent blur-3xl opacity-50" />

        {/* Floating Decorative Elements */}
        <div className="absolute top-20 right-[10%] w-64 h-64 bg-saffron/10 blur-[100px] rounded-full animate-float opacity-30" />
        <div className="absolute bottom-10 left-[10%] w-96 h-96 bg-primary/10 blur-[120px] rounded-full animate-pulse opacity-30" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Animated Badge */}
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-2xl px-8 py-3 rounded-full border border-white/20 mb-12 animate-in fade-in slide-in-from-top duration-1000 shadow-2xl">
              <span className="w-2.5 h-2.5 bg-saffron rounded-full animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
              <p className="text-[10px] sm:text-xs font-black text-white/70 uppercase tracking-[0.5em]">L'Excellence du Foot Africain</p>
            </div>

            {/* Dramatic Header */}
            <div className="relative mb-12 animate-in fade-in zoom-in duration-1000 delay-200">
              <h1 className="font-black text-6xl md:text-[120px] text-white leading-none tracking-tighter mb-4 drop-shadow-2xl">
                TABLEAU <span className="text-saffron block md:inline text-glow-saffron">FINAL</span>
              </h1>
              <div className="h-2 w-32 bg-saffron mx-auto rounded-full mt-4 shadow-[0_0_20px_rgba(245,158,11,0.5)]" />
            </div>

            {/* Modern Subtitle */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16 animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
              <p className="text-white/80 text-lg md:text-2xl font-medium max-w-3xl leading-relaxed">
                Prédisez la gloire. Marquez l'histoire. Entrez dans la légende de la <span className="text-white font-black underline decoration-saffron decoration-4 underline-offset-8">CAN 2025</span> au Royaume du Maroc.
              </p>
            </div>

            {/* Dynamic Actions */}
            <div className="flex flex-wrap items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-700">
              {user ? (
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary to-saffron rounded-full blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                  <Button
                    onClick={savePredictions}
                    disabled={isSaving}
                    className="relative bg-[#020617] hover:bg-[#0a0f1d] text-white border border-white/10 h-20 px-16 rounded-full text-xl font-black uppercase tracking-widest transition-all duration-500 group shadow-2xl"
                  >
                    {isSaving ? (
                      <Loader2 className="w-8 h-8 animate-spin mr-4" />
                    ) : (
                      <Save className="w-8 h-8 mr-4 transition-transform group-hover:rotate-12 group-hover:scale-110" />
                    )}
                    Sauvegarder mon Destin
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => navigate('/auth')}
                  className="bg-saffron hover:bg-saffron/90 text-navy h-20 px-16 rounded-full text-xl font-black uppercase tracking-widest shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all duration-500 transform hover:scale-105 active:scale-95 group"
                >
                  <LogIn className="w-8 h-8 mr-4 transition-transform group-hover:translate-x-2" />
                  Entrer dans l'Arène
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Clean Fade Out */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-b from-transparent to-[#020617]" />
      </section>



      <main className="container mx-auto px-4 py-12">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground animate-pulse">Chargement du tableau...</p>
          </div>
        ) : queryError ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4 bg-white/50 backdrop-blur-sm rounded-3xl border border-star-red/20 shadow-xl">
            <div className="p-4 bg-star-red/10 rounded-full">
              <Shield className="w-8 h-8 text-star-red" />
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-royal-emerald mb-1">Erreur de chargement</h2>
              <p className="text-sm text-muted-foreground max-w-md">
                Impossible de charger les équipes pour le tableau final.
              </p>
              {queryError instanceof Error && (
                <p className="text-[10px] font-mono text-star-red/60 mt-2 bg-black/5 p-2 rounded">
                  {queryError.message}
                </p>
              )}
            </div>
            <Button
              onClick={() => refetch()}
              variant="outline"
              className="mt-2 border-royal-emerald/20 text-royal-emerald"
            >
              Réessayer le chargement
            </Button>
          </div>
        ) : teams ? (
          <TournamentBracket teams={teams} />
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            Aucune donnée d'équipe disponible.
          </div>
        )}
      </main>

      <PrizesSection winner={champion} />
      <Leaderboard />

      {/* Sticky mobile save button */}
      {user && (
        <div className="fixed bottom-6 right-6 z-50 md:hidden">
          <Button
            size="icon"
            className="w-14 h-14 rounded-full bg-secondary text-navy shadow-xl border-2 border-white/20"
            onClick={savePredictions}
            disabled={isSaving}
          >
            {isSaving ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
          </Button>
        </div>
      )}
      {/* Chatbot Removed */}
    </div>
  );
};

export default Bracket;
