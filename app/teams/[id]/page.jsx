'use client';

import { useParams } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import PlayerCard from '@/components/player-card';
import { teams } from '@/lib/mock-data';
import { getIcon } from '@/lib/icons';
import { Users } from 'lucide-react';
import Link from 'next/link';

export default function TeamPage() {
  const params = useParams();
  const team = teams.find(t => t.id === parseInt(params.id));

  if (!team) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground mb-4">Team not found</p>
            <Link href="/teams" className="text-accent hover:text-primary transition-colors">
              Back to Teams →
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const totalMatches = team.wins + team.draws + team.losses;
  const drawPercentage = totalMatches > 0 ? ((team.draws / totalMatches) * 100).toFixed(1) : 0;
  const winPercentage = totalMatches > 0 ? ((team.wins / totalMatches) * 100).toFixed(1) : 0;
  const lossPercentage = totalMatches > 0 ? ((team.losses / totalMatches) * 100).toFixed(1) : 0;

  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Team Header */}
          <div className="mb-12">
            <Link href="/teams" className="text-accent hover:text-primary transition-colors mb-6 inline-block">
              ← Back to Teams
            </Link>

            <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-8 md:p-12">
              <div className="flex items-start gap-8 mb-8">
                <div className="w-20 h-20 flex items-center justify-center bg-accent/10 rounded-xl">{getIcon(team.logo, { className: "w-12 h-12 text-accent" })}</div>
                <div className="flex-1">
                  <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">{team.name}</h1>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-muted-foreground text-sm mb-1">Captain</p>
                      <p className="text-xl font-bold text-accent">{team.captain}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm mb-1">Founded</p>
                      <p className="text-xl font-bold text-accent">{team.founded}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="bg-background/50 rounded p-4 border border-border/50">
                  <p className="text-muted-foreground text-sm mb-1">Matches</p>
                  <p className="text-3xl font-bold text-accent">{totalMatches}</p>
                </div>
                <div className="bg-background/50 rounded p-4 border border-border/50">
                  <p className="text-muted-foreground text-sm mb-1">Wins</p>
                  <p className="text-3xl font-bold text-foreground">{team.wins}</p>
                </div>
                <div className="bg-background/50 rounded p-4 border border-border/50">
                  <p className="text-muted-foreground text-sm mb-1">Draws</p>
                  <p className="text-3xl font-bold text-foreground">{team.draws}</p>
                </div>
                <div className="bg-background/50 rounded p-4 border border-border/50">
                  <p className="text-muted-foreground text-sm mb-1">Losses</p>
                  <p className="text-3xl font-bold text-foreground">{team.losses}</p>
                </div>
                <div className="bg-accent/20 rounded p-4 border border-accent/50">
                  <p className="text-muted-foreground text-sm mb-1">Points</p>
                  <p className="text-3xl font-bold text-accent">{team.points}</p>
                </div>
              </div>

              {/* Performance Stats */}
              <div className="mt-8 pt-8 border-t border-border/50">
                <h3 className="font-bold text-foreground mb-4">Performance</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Win Rate</span>
                      <span className="text-sm font-bold text-foreground">{winPercentage}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: `${winPercentage}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Draw Rate</span>
                      <span className="text-sm font-bold text-foreground">{drawPercentage}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${drawPercentage}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Loss Rate</span>
                      <span className="text-sm font-bold text-foreground">{lossPercentage}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: `${lossPercentage}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Goal Stats */}
              <div className="mt-8 pt-8 border-t border-border/50">
                <h3 className="font-bold text-foreground mb-4">Goal Statistics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-background/50 rounded p-4 border border-border/50">
                    <p className="text-muted-foreground text-sm mb-1">Goals For</p>
                    <p className="text-2xl font-bold text-green-400">
                      {team.players.reduce((sum, p) => sum + (p.goals || 0), 0)}
                    </p>
                  </div>
                  <div className="bg-background/50 rounded p-4 border border-border/50">
                    <p className="text-muted-foreground text-sm mb-1">Goal Difference</p>
                    <p className="text-2xl font-bold text-accent">{team.goalsDifference}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Squad */}
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-8">
              Team <span className="text-accent">Squad</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.players.map(player => (
                <PlayerCard key={player.id} player={player} teamId={team.id} teamName={team.name} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
