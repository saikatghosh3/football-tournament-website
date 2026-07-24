'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import TeamCard from '@/components/team-card';
import { teams } from '@/lib/mock-data';
import { useState } from 'react';

export default function TeamsPage() {
  const [sortBy, setSortBy] = useState('points');

  const sortedTeams = [...teams].sort((a, b) => {
    switch (sortBy) {
      case 'points':
        return b.points - a.points;
      case 'wins':
        return b.wins - a.wins;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              All <span className="text-accent">Teams</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore all {teams.length} participating teams in the Community Football Championship 2024
            </p>
          </div>

          {/* Sort Controls */}
          <div className="mb-12 flex gap-4 flex-wrap">
            <button
              onClick={() => setSortBy('points')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                sortBy === 'points'
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              By Points
            </button>
            <button
              onClick={() => setSortBy('wins')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                sortBy === 'wins'
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              By Wins
            </button>
            <button
              onClick={() => setSortBy('name')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                sortBy === 'name'
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              By Name
            </button>
          </div>

          {/* Teams Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedTeams.map((team) => (
              <TeamCard key={team.id} team={team} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
