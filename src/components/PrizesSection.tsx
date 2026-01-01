import { Gift, Medal, Star } from "lucide-react";
import { Tables } from "@/integrations/supabase/types";

interface PrizesSectionProps {
    winner?: Tables<"teams"> | null;
}

export const PrizesSection = ({ winner }: PrizesSectionProps) => {
    const prizes = [
        {
            rank: "1er Prix",
            title: winner ? `Champion: ${winner.name}` : "Maillot Officiel + VIP",
            description: "Le maillot officiel de l'équipe championne et une place VIP pour un match.",
            icon: <Star className="w-8 h-8 text-yellow-500" />,
            color: "bg-yellow-50 border-yellow-200",
        },
        {
            rank: "2ème Prix",
            title: "Ballon Officiel",
            description: "Le ballon officiel du tournoi dédicacé par les joueurs.",
            icon: <Medal className="w-8 h-8 text-slate-400" />,
            color: "bg-slate-50 border-slate-200",
        },
        {
            rank: "3ème Prix",
            title: "Goodies CAN 2025",
            description: "Un pack exclusif de produits dérivés du tournoi.",
            icon: <Medal className="w-8 h-8 text-amber-700" />,
            color: "bg-orange-50 border-orange-200",
        },
    ];

    return (
        <section className="py-24 bg-[#020617] relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-saffron/5 blur-[120px] rounded-full translate-x-1/2 translate-y-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-[10px] font-black uppercase tracking-[0.3em] mb-6 backdrop-blur-md">
                        <Gift className="w-3.5 h-3.5 text-saffron" />
                        Récompenses Exclusive
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter drop-shadow-2xl">
                        GAGNEZ DES <span className="text-saffron text-glow-saffron">CADEAUX</span> !
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
                        Faites vos meilleures prédictions et tentez de remporter l'un de nos prix exclusifs CAN 2025.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {prizes.map((prize, index) => (
                        <div
                            key={index}
                            className={`group relative p-8 rounded-[32px] border transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2
                                ${index === 0
                                    ? 'bg-white/10 border-saffron/30 shadow-[0_20px_40px_-15px_rgba(245,158,11,0.2)]'
                                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                                }
                            `}
                        >
                            <div className="relative mb-8">
                                <div className={`absolute inset-0 blur-2xl opacity-20 rounded-full ${index === 0 ? 'bg-saffron' : 'bg-white'}`} />
                                <div className="relative w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-5 backdrop-blur-xl group-hover:scale-110 transition-transform duration-500">
                                    {prize.icon}
                                </div>
                            </div>

                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60 mb-2 block">
                                {prize.rank}
                            </span>
                            <h3 className="text-2xl font-black text-white mb-3 group-hover:text-saffron transition-colors">
                                {prize.title}
                            </h3>
                            <p className="text-white/60 text-sm leading-relaxed font-medium">
                                {prize.description}
                            </p>

                            {index === 0 && (
                                <div className="absolute -top-4 -right-4 w-12 h-12 bg-saffron rounded-2xl flex items-center justify-center shadow-[0_10px_20px_rgba(245,158,11,0.4)] rotate-12 group-hover:rotate-0 transition-transform">
                                    <Star className="w-6 h-6 text-navy fill-current" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
