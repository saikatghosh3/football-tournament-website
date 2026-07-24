'use client';

import Link from 'next/link';
import { getIcon } from '@/lib/icons';

export default function TeamCard({ team }) {
  return (
    <Link href={`/teams/${team.id}`}>
      <div className="group cursor-pointer h-full">
        <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 h-full hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 transform hover:-translate-y-1">
          <div className="flex flex-col h-full">
            {/* Team Logo and Name */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 flex items-center justify-center">{getIcon(team.logo, { className: "w-8 h-8 text-accent" })}</div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                  {team.name}
                </h3>
                <p className="text-sm text-muted-foreground">Captain: {team.captain}</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-background/50 rounded p-3 border border-border/50">
                <p className="text-xs text-muted-foreground">Matches</p>
                <p className="text-xl font-bold text-accent">
                  {team.wins + team.draws + team.losses}
                </p>
              </div>
              <div className="bg-background/50 rounded p-3 border border-border/50">
                <p className="text-xs text-muted-foreground">Wins</p>
                <p className="text-xl font-bold text-foreground">{team.wins}</p>
              </div>
              <div className="bg-background/50 rounded p-3 border border-border/50">
                <p className="text-xs text-muted-foreground">Points</p>
                <p className="text-xl font-bold text-foreground">{team.points}</p>
              </div>
              <div className="bg-background/50 rounded p-3 border border-border/50">
                <p className="text-xs text-muted-foreground">GD</p>
                <p className="text-xl font-bold text-foreground">{team.goalsDifference}</p>
              </div>
            </div>

            {/* Players Preview */}
            <div className="mt-auto">
              <p className="text-xs text-muted-foreground mb-2">Squad Preview</p>
              <div className="flex gap-1">
                {team.players.slice(0, 4).map(player => (
                  <div
                    key={player.id}
                    className="w-8 h-8 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center text-xs font-bold text-accent hover:bg-accent/40 transition-colors"
                    title={player.name}
                  >
                    {player.number}
                  </div>
                ))}
                {team.players.length > 4 && (
                  <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center text-xs font-bold text-accent">
                    +{team.players.length - 4}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
