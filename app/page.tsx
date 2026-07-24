'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import TeamCard from '@/components/team-card';
import FixtureCard from '@/components/fixture-card';
import Link from 'next/link';
import { tournamentData, teams, fixtures, awards } from '@/lib/mock-data';
import { CircleDot, Trophy, Medal, Target } from 'lucide-react';
import { getIcon } from '@/lib/icons';

export default function Home() {
  const upcomingFixtures = fixtures.slice(0, 3);

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden min-h-[520px]">
          <div className="absolute inset-0">
            <img
              src="/images/hero-bg.gif"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-background/30"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-6">
                <CircleDot className="w-16 h-16 text-accent" />
                <h1 className="text-5xl md:text-7xl font-bold text-foreground">
                  Community Football <span className="text-accent">Championship</span>
                </h1>
              </div>
              <p className="text-xl md:text-2xl text-muted-foreground mb-4">
                {tournamentData.tagline}
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Season {tournamentData.season} &bull; {tournamentData.statistics.totalMatches} Matches &bull; {tournamentData.statistics.totalGoals} Goals
              </p>

              <div className="flex gap-4 flex-wrap">
                <Link
                  href="/teams"
                  className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-all transform hover:scale-105"
                >
                  Explore Teams
                </Link>
                <Link
                  href="/standings"
                  className="px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors border border-border"
                >
                  View Standings
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Championship Stats */}
        <section className="py-16 border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  {tournamentData.statistics.totalMatches}
                </p>
                <p className="text-muted-foreground">Matches Played</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  {tournamentData.statistics.totalGoals}
                </p>
                <p className="text-muted-foreground">Goals Scored</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  {teams.length}
                </p>
                <p className="text-muted-foreground">Participating Teams</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  {tournamentData.statistics.totalAttendance.toLocaleString()}
                </p>
                <p className="text-muted-foreground">Total Attendance</p>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Fixtures */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-4xl font-bold text-foreground">
                Upcoming <span className="text-accent">Fixtures</span>
              </h2>
              <Link href="/fixtures" className="text-accent hover:text-primary transition-colors font-semibold">
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {upcomingFixtures.map(fixture => (
                <FixtureCard key={fixture.id} fixture={fixture} />
              ))}
            </div>
          </div>
        </section>

        {/* Championship Winners */}
        <section className="py-20 border-t border-border">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              <span className="text-accent">Season {tournamentData.season}</span> Winners
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
              {/* Runner-up */}
              <div className="text-center">
                <div className="flex justify-center mb-4"><Medal className="w-10 h-10 text-muted-foreground" /></div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Runner-Up</h3>
                <p className="text-lg text-accent font-semibold mb-2">{tournamentData.runnerUp.name}</p>
                {getIcon(tournamentData.runnerUp.logo, { className: "w-6 h-6 text-accent mx-auto" })}
              </div>

              {/* Champion */}
              <div className="text-center transform scale-110 md:scale-100">
                <div className="flex justify-center mb-4"><Trophy className="w-12 h-12 text-accent" /></div>
                <h3 className="text-3xl font-bold text-accent mb-2">CHAMPION</h3>
                <p className="text-2xl text-foreground font-bold mb-2">{tournamentData.champion.name}</p>
                {getIcon(tournamentData.champion.logo, { className: "w-10 h-10 text-accent mx-auto" })}
              </div>

              {/* Top Scorer */}
              <div className="text-center">
                <div className="flex justify-center mb-4"><Target className="w-10 h-10 text-accent" /></div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Top Scorer</h3>
                <p className="text-lg text-accent font-semibold">{tournamentData.statistics.topScorer}</p>
                <p className="text-muted-foreground text-sm mt-2">Golden Boot Winner</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Teams */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-4xl font-bold text-foreground">
                Featured <span className="text-accent">Teams</span>
              </h2>
              <Link href="/teams" className="text-accent hover:text-primary transition-colors font-semibold">
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teams.slice(0, 3).map(team => (
                <TeamCard key={team.id} team={team} />
              ))}
            </div>
          </div>
        </section>

        {/* Awards Section */}
        <section className="py-20 border-t border-border">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Tournament <span className="text-accent">Awards</span>
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {awards.slice(0, 6).map((award, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 text-center hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/20"
                >
                  <div className="flex justify-center mb-3 text-accent">{getIcon(award.logo, { className: "w-8 h-8" })}</div>
                  <h3 className="font-bold text-foreground mb-2">{award.title}</h3>
                  <p className="text-sm text-accent">
                    {award.player || award.team}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/20 to-primary/20 border-t border-border">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Want to Learn More?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Explore player rankings, tournament history, and detailed match statistics
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                href="/rankings"
                className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-all transform hover:scale-105"
              >
                Player Rankings
              </Link>
              <Link
                href="/history"
                className="px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors border border-border"
              >
                Tournament History
              </Link>
              <Link
                href="/results"
                className="px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors border border-border"
              >
                Match Results
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
