'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { tournamentHistory } from '@/lib/mock-data';

export default function HistoryPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Tournament <span className="text-accent">History</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Look back at past seasons of the Community Football Championship
            </p>
          </div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent via-primary to-transparent opacity-30 md:-translate-x-1/2"></div>

              {/* Timeline Items */}
              <div className="space-y-12">
                {tournamentHistory.map((season, index) => (
                  <div key={season.year} className={`relative ${index % 2 === 0 ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:pr-8'} md:w-1/2`}>
                    {/* Timeline Dot */}
                    <div className="absolute left-0 top-4 w-12 h-12 bg-background border-4 border-accent rounded-full flex items-center justify-center text-foreground font-bold md:left-1/2 md:-translate-x-1/2">
                      {season.year % 100}
                    </div>

                    {/* Card */}
                    <div className="ml-20 md:ml-0 bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/20">
                      <p className="text-sm text-accent font-semibold mb-2">Season {season.year}</p>

                      <div className="space-y-4">
                        <div>
                          <p className="text-muted-foreground text-sm mb-1">Champion</p>
                          <p className="text-xl font-bold text-foreground">{season.champion}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-muted-foreground text-sm mb-1">Runner-Up</p>
                            <p className="text-sm font-semibold text-foreground">{season.runnerUp}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-sm mb-1">Matches</p>
                            <p className="text-sm font-semibold text-accent">{season.totalMatches}</p>
                          </div>
                        </div>

                        <div className="border-t border-border/50 pt-4">
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <p className="text-muted-foreground text-sm mb-1">Top Scorer</p>
                              <p className="text-sm font-semibold text-green-400">{season.topScorer}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground text-sm mb-1">Best Goalkeeper</p>
                              <p className="text-sm font-semibold text-purple-400">{season.bestGoalkeeper}</p>
                            </div>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-sm mb-1">Player of the Season</p>
                            <p className="text-sm font-semibold text-accent">{season.bestPlayer}</p>
                          </div>
                        </div>

                        <div className="border-t border-border/50 pt-4 text-xs text-muted-foreground">
                          {season.totalGoals} total goals scored
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
