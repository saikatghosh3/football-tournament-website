'use client';

import Link from 'next/link';
import { Trophy, Medal } from 'lucide-react';

export default function RankingCard({ player, rank }) {
  const getMedalDisplay = (rank) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-accent" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-muted-foreground" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span>{rank}</span>;
  };

  const getPositionColor = (position) => {
    switch (position) {
      case 'Forward':
        return 'text-green-400';
      case 'Midfielder':
        return 'text-blue-400';
      case 'Defender':
        return 'text-yellow-400';
      case 'Goalkeeper':
        return 'text-purple-400';
      default:
        return 'text-accent';
    }
  };

  return (
    <Link href={`/players/${player.id}`}>
      <div className="group cursor-pointer">
        <div className="bg-gradient-to-r from-secondary/50 to-background border border-border rounded-lg p-4 hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
          <div className="flex items-center gap-4">
            {/* Rank */}
            <div className="flex-shrink-0">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg ${
                rank <= 3 ? 'bg-accent/20 text-accent' : 'bg-secondary text-muted-foreground'
              }`}>
                {getMedalDisplay(rank)}
              </div>
            </div>

            {/* Player Info */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors truncate">
                {player.name}
              </h3>
              <p className={`text-xs font-semibold ${getPositionColor(player.position)}`}>
                {player.position}
              </p>
              <p className="text-xs text-muted-foreground truncate">{player.teamName}</p>
            </div>

            {/* Rating */}
            <div className="flex-shrink-0 text-right">
              <p className="text-lg font-bold text-accent">{player.rating}</p>
              <p className="text-xs text-muted-foreground">pts</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
