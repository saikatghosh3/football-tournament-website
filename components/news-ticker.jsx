'use client';

import { useEffect, useRef, useState } from 'react';
import { fixtures, teams } from '@/lib/mock-data';
import { Calendar, Clock, MapPin, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function NewsTicker() {
  const upcoming = fixtures.filter(f => f.status === 'upcoming');
  const [paused, setPaused] = useState(false);
  const scrollRef = useRef(null);

  const tickerItems = upcoming.map(f => {
    const home = teams.find(t => t.id === f.homeTeamId);
    const away = teams.find(t => t.id === f.awayTeamId);
    const dateObj = new Date(f.date);
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return {
      id: f.id,
      homeName: home?.name || 'TBD',
      awayName: away?.name || 'TBD',
      date: formattedDate,
      time: f.time,
      venue: f.venue,
    };
  });

  const doubled = [...tickerItems, ...tickerItems];

  return (
    <div className="w-full bg-accent/10 border-y border-accent/20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div
          className="flex items-center h-11"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Live badge */}
          <div className="flex-shrink-0 flex items-center gap-2 mr-4 pr-4 border-r border-accent/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-xs font-bold text-accent uppercase tracking-wider whitespace-nowrap">Upcoming</span>
          </div>

          {/* Scrolling ticker */}
          <div className="overflow-hidden flex-1">
            <div
              ref={scrollRef}
              className="flex whitespace-nowrap gap-8 animate-ticker"
              style={{ animationPlayState: paused ? 'paused' : 'running' }}
            >
              {doubled.map((item, idx) => (
                <Link
                  key={`${item.id}-${idx}`}
                  href="/fixtures"
                  className="inline-flex items-center gap-3 text-sm text-foreground/80 hover:text-accent transition-colors shrink-0"
                >
                  <span className="font-semibold">{item.homeName}</span>
                  <span className="text-accent font-bold text-xs">VS</span>
                  <span className="font-semibold">{item.awayName}</span>
                  <span className="flex items-center gap-1 text-muted-foreground text-xs">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground text-xs">
                    <Clock className="w-3 h-3" />
                    {item.time}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground text-xs">
                    <MapPin className="w-3 h-3" />
                    {item.venue}
                  </span>
                  <ChevronRight className="w-3 h-3 text-accent" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
