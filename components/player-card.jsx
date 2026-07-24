'use client';

import Link from 'next/link';
import { getIcon } from '@/lib/icons';
import { Circle, Shield, Target, Hand } from 'lucide-react';

const getPositionIcon = (pos) => {
  switch (pos) {
    case 'Forward': return <Circle className="w-6 h-6 text-accent" />;
    case 'Goalkeeper': return <Hand className="w-6 h-6 text-accent" />;
    case 'Defender': return <Shield className="w-6 h-6 text-accent" />;
    case 'Midfielder': return <Target className="w-6 h-6 text-accent" />;
    default: return <Circle className="w-6 h-6 text-accent" />;
  }
};

export default function PlayerCard({ player, teamId, teamName }) {
  const playerUrl = `/players/${player.id}`;

  return (
    <Link href={playerUrl}>
      <div className="group cursor-pointer h-full">
        <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 h-full hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 transform hover:-translate-y-1">
          {/* Player Number Badge */}
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center">
              <span className="text-lg font-bold text-accent">{player.number}</span>
            </div>
            <span className="text-2xl">{getPositionIcon(player.position)}</span>
          </div>

          {/* Player Info */}
          <div className="mb-4">
            <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
              {player.name}
            </h3>
            <p className="text-sm text-muted-foreground">{player.position}</p>
            <p className="text-xs text-muted-foreground mt-1">{teamName}</p>
          </div>

          {/* Stats Grid */}
          <div className="space-y-2">
            {player.position === 'Goalkeeper' ? (
              <>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Saves</span>
                  <span className="font-bold text-accent">{player.saves || 0}</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Goals</span>
                  <span className="font-bold text-accent">{player.goals || 0}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Assists</span>
                  <span className="font-bold text-accent">{player.assists || 0}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
