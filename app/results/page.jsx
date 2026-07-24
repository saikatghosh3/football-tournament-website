'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import { matchResults, teams } from '@/lib/mock-data';
import { getIcon } from '@/lib/icons';

export default function ResultsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Match <span className="text-accent">Results</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              View completed matches and detailed statistics
            </p>
          </div>

          {/* Results List */}
          <div className="space-y-6">
            {matchResults.map((match) => {
              const homeTeam = teams.find(t => t.id === match.homeTeamId);
              const awayTeam = teams.find(t => t.id === match.awayTeamId);
              const dateObj = new Date(match.date);
              const formattedDate = dateObj.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });

              return (
                <Link key={match.id} href={`/results/${match.id}`}>
                  <div className="group cursor-pointer">
                    <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-8 hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 transform hover:-translate-y-1">
                      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        {/* Home Team */}
                        <div className="flex-1 text-center md:text-right">
                          <div className="flex items-center gap-3 justify-center md:justify-end mb-2">
                            <div className="w-10 h-10 flex items-center justify-center">{getIcon(homeTeam?.logo, { className: "w-8 h-8 text-accent" })}</div>
                            <span className="text-lg text-muted-foreground">{homeTeam?.name}</span>
                          </div>
                        </div>

                        {/* Score */}
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <p className="text-5xl font-bold text-foreground">{match.homeScore}</p>
                            <p className="text-xs text-muted-foreground mt-1">Goals</p>
                          </div>
                          <div className="text-center text-muted-foreground font-semibold">vs</div>
                          <div className="text-center">
                            <p className="text-5xl font-bold text-foreground">{match.awayScore}</p>
                            <p className="text-xs text-muted-foreground mt-1">Goals</p>
                          </div>
                        </div>

                        {/* Away Team */}
                        <div className="flex-1 text-center md:text-left">
                          <div className="flex items-center gap-3 justify-center md:justify-start">
                            <span className="text-lg text-muted-foreground">{awayTeam?.name}</span>
                            <div className="w-10 h-10 flex items-center justify-center">{getIcon(awayTeam?.logo, { className: "w-8 h-8 text-accent" })}</div>
                          </div>
                        </div>
                      </div>

                      {/* Match Info Footer */}
                      <div className="mt-6 pt-6 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                        <span>{formattedDate} • {match.venue}</span>
                        <span className="text-accent group-hover:text-primary transition-colors font-semibold">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
