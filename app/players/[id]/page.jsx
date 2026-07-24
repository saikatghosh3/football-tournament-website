'use client';

import { useParams } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { teams, playerRankings } from '@/lib/mock-data';
import Link from 'next/link';
import Image from 'next/image';
import { Circle, Shield, Target, Hand, Crown, ChevronRight, AlertTriangle, User } from 'lucide-react';

export default function PlayerPage() {
  const params = useParams();
  const player = playerRankings.find(p => p.id === parseInt(params.id));

  if (!player) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground mb-4">Player not found</p>
            <Link href="/rankings" className="text-accent hover:text-primary transition-colors">
              Back to Rankings →
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const getPositionIcon = (position, className = "w-8 h-8") => {
    switch (position) {
      case 'Forward': return <Circle className={className} />;
      case 'Midfielder': return <Target className={className} />;
      case 'Defender': return <Shield className={className} />;
      case 'Goalkeeper': return <Hand className={className} />;
      default: return <User className={className} />;
    }
  };

  const getPositionColor = (position) => {
    switch (position) {
      case 'Forward':
        return 'from-green-500 to-emerald-600';
      case 'Midfielder':
        return 'from-blue-500 to-cyan-600';
      case 'Defender':
        return 'from-yellow-500 to-orange-600';
      case 'Goalkeeper':
        return 'from-purple-500 to-pink-600';
      default:
        return 'from-accent to-primary';
    }
  };

  const StatBox = ({ label, value, color = 'text-accent' }) => (
    <div className="bg-background/50 rounded-lg p-4 border border-border/50 hover:border-accent/50 transition-colors">
      <p className="text-muted-foreground text-xs mb-2 uppercase tracking-wider">{label}</p>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );

  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Breadcrumb Navigation */}
          <div className="mb-8 flex gap-2 items-center text-sm">
            <Link href="/teams" className="text-accent hover:text-primary transition-colors">
              Teams
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href={`/teams/${player.teamId}`} className="text-accent hover:text-primary transition-colors">
              {player.teamName}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{player.name}</span>
          </div>

          {/* Hero Section - Player Card */}
          <div className={`bg-gradient-to-br ${getPositionColor(player.position)} rounded-lg p-8 md:p-12 mb-12 text-white relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-4">{getPositionIcon(player.position, "w-32 h-32")}</div>
            </div>
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white/30 flex-shrink-0">
                  <Image
                    src={player.photo || `/images/player${((player.id - 1) % 25) + 1}.jpg`}
                    alt={player.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-widest opacity-80 mb-2">Player Profile</p>
                  <h1 className="text-5xl md:text-6xl font-bold mb-2">{player.name}</h1>
                  <p className="text-2xl opacity-90">{player.position}</p>
                </div>
                <div className="md:ml-auto flex gap-4">
                  <div className="text-center">
                    <p className="text-4xl font-bold mb-2">#{player.number}</p>
                    <p className="text-sm opacity-75">Jersey</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold mb-2">{player.rating}</p>
                    <p className="text-sm opacity-75">Rating</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="bg-white/20 px-4 py-2 rounded-full text-sm">{player.teamName}</span>
                {player.isTeamCaptain && <span className="bg-white/30 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1"><Crown className="w-4 h-4" /> Team Captain</span>}
                <span className="bg-white/20 px-4 py-2 rounded-full text-sm">{player.matches} Matches</span>
              </div>
            </div>
          </div>

          {/* Main Content - Two Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Sidebar - Key Info */}
            <div className="lg:col-span-1">
              {/* Permanent ID Card */}
              <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 mb-6">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Permanent ID</h3>
                <div className="bg-accent/20 border-2 border-accent rounded-lg p-6 text-center">
                  <p className="text-4xl font-bold text-accent">{player.id}</p>
                  <p className="text-xs text-muted-foreground mt-2">Community ID</p>
                </div>
              </div>

              {/* Position & Team */}
              <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 space-y-4">
                <div>
                  <p className="text-muted-foreground text-xs mb-2 uppercase tracking-wider">Position</p>
                  <div className="flex items-center gap-2">
                    {getPositionIcon(player.position, "w-5 h-5 text-accent")}
                    <p className="text-foreground font-semibold text-lg">{player.position}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-border/50">
                  <p className="text-muted-foreground text-xs mb-2 uppercase tracking-wider">Team</p>
                  <Link href={`/teams/${player.teamId}`} className="text-accent hover:text-primary transition-colors font-semibold">
                    {player.teamName}
                  </Link>
                </div>
                <div className="pt-4 border-t border-border/50">
                  <p className="text-muted-foreground text-xs mb-2 uppercase tracking-wider">Jersey Number</p>
                  <p className="text-accent font-bold text-xl">#{player.number}</p>
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 mt-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Achievements</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">MOTM Awards</span>
                    <span className="text-2xl font-bold text-accent">{player.motmAwards}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-border/50">
                    <span className="text-muted-foreground">Trophies Won</span>
                    <span className="text-2xl font-bold text-accent">{player.trophies}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Statistics */}
            <div className="lg:col-span-2">
              {/* Match Statistics */}
              <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Match Statistics</h2>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  <StatBox label="Total Matches" value={player.matches} color="text-foreground" />
                  <StatBox label="Total Goals" value={player.goals} color="text-green-400" />
                  <StatBox label="Total Assists" value={player.assists} color="text-blue-400" />
                </div>

                {player.position === 'Goalkeeper' ? (
                  <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                    <StatBox label="Total Saves" value={player.saves} color="text-cyan-400" />
                    <StatBox label="Ball Clears" value={player.ballClears} color="text-yellow-400" />
                  </div>
                ) : player.position === 'Defender' ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <StatBox label="Ball Clears" value={player.ballClears} color="text-yellow-400" />
                    <StatBox label="Chances Created" value={player.chancesCreated} color="text-cyan-400" />
                    <StatBox label="Missed Chances" value={player.missedChances} color="text-orange-400" />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <StatBox label="Chances Created" value={player.chancesCreated} color="text-cyan-400" />
                    <StatBox label="Missed Chances" value={player.missedChances} color="text-orange-400" />
                    <StatBox label="Ball Clears" value={player.ballClears} color="text-yellow-400" />
                  </div>
                )}
              </div>

              {/* Disciplinary Record */}
              <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-yellow-400" /> Disciplinary Record
                </h2>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-6 text-center">
                    <p className="text-4xl font-bold text-yellow-400">{player.yellowCards}</p>
                    <p className="text-sm text-muted-foreground mt-2">Yellow Cards</p>
                  </div>
                  <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-6 text-center">
                    <p className="text-4xl font-bold text-red-400">{player.redCards}</p>
                    <p className="text-sm text-muted-foreground mt-2">Red Cards</p>
                  </div>
                </div>

                <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                  <p className="text-muted-foreground text-sm">Total Discipline Points</p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    {player.yellowCards * 1 + player.redCards * 3}
                  </p>
                </div>
              </div>

              {/* Performance Summary */}
              <div className="bg-gradient-to-br from-accent/20 to-primary/20 border border-accent/50 rounded-lg p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Player Summary</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    <span className="text-foreground font-semibold">{player.name}</span> is a talented {player.position.toLowerCase()} playing for <span className="text-foreground font-semibold">{player.teamName}</span>.
                  </p>
                  <p>
                    With an overall rating of <span className="text-accent font-bold">{player.rating}</span>, they have made <span className="text-accent font-bold">{player.matches}</span> appearances this season.
                  </p>
                  <p>
                    They have earned <span className="text-accent font-bold">{player.motmAwards}</span> Man of the Match awards and won <span className="text-accent font-bold">{player.trophies}</span> trophy/trophies with their team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
