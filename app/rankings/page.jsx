'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import RankingCard from '@/components/ranking-card';
import { playerRankings, getTopPlayers } from '@/lib/mock-data';
import { useState } from 'react';

export default function RankingsPage() {
  const [category, setCategory] = useState('overall');

  const topPlayers = getTopPlayers(category, 20);

  const categoryInfo = {
    overall: {
      title: 'Overall Rankings',
      description: 'Top players ranked by overall performance'
    },
    goalscorers: {
      title: 'Top Scorers',
      description: 'Players with the most goals'
    },
    assists: {
      title: 'Top Assist Providers',
      description: 'Players with the most assists'
    },
    goalkeepers: {
      title: 'Best Goalkeepers',
      description: 'Top goalkeepers by performance'
    },
    defenders: {
      title: 'Top Defenders',
      description: 'Best defensive players'
    }
  };

  const info = categoryInfo[category];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Player <span className="text-accent">Rankings</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Check out the top players across different categories
            </p>
          </div>

          {/* Category Tabs */}
          <div className="mb-12 flex gap-3 flex-wrap">
            {Object.keys(categoryInfo).map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  category === cat
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                {categoryInfo[cat].title}
              </button>
            ))}
          </div>

          {/* Current Category Info */}
          <div className="mb-8 p-4 bg-accent/10 border border-accent/30 rounded-lg">
            <h2 className="text-2xl font-bold text-foreground mb-1">{info.title}</h2>
            <p className="text-muted-foreground">{info.description}</p>
          </div>

          {/* Rankings List */}
          <div className="space-y-4">
            {topPlayers.map((player, index) => (
              <RankingCard key={player.id} player={player} rank={index + 1} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
