'use client';

import Link from 'next/link';
import { teams } from '@/lib/mock-data';
import { getIcon } from '@/lib/icons';
import { Calendar } from 'lucide-react';

export default function FixtureCard({ fixture }) {
  const homeTeam = teams.find(t => t.id === fixture.homeTeamId);
  const awayTeam = teams.find(t => t.id === fixture.awayTeamId);

  const dateObj = new Date(fixture.date);
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Link href={`/fixtures/${fixture.id}`}>
      <div className="group cursor-pointer">
        <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 transform hover:-translate-y-1">
          {/* Date and Venue */}
          <div className="text-center mb-4 pb-4 border-b border-border/50">
            <p className="text-sm text-muted-foreground">{formattedDate}</p>
            <p className="text-xs text-muted-foreground">{fixture.time} • {fixture.venue}</p>
          </div>

          {/* Teams */}
          <div className="flex items-center gap-4">
            {/* Home Team */}
            <div className="flex-1 text-center">
              <div className="flex justify-center mb-2">{getIcon(homeTeam?.logo, { className: "w-8 h-8 text-accent" })}</div>
              <p className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                {homeTeam?.name}
              </p>
            </div>

            {/* VS */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-accent font-bold text-lg">VS</span>
              <div className="w-1 h-1 bg-accent rounded-full"></div>
            </div>

            {/* Away Team */}
            <div className="flex-1 text-center">
              <div className="flex justify-center mb-2">{getIcon(awayTeam?.logo, { className: "w-8 h-8 text-accent" })}</div>
              <p className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                {awayTeam?.name}
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <div className="mt-4 pt-4 border-t border-border/50">
            <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full">
              {fixture.status === 'upcoming' ? <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Upcoming</span> : 'Scheduled'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
