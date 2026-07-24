'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import FixtureCard from '@/components/fixture-card';
import { fixtures, teams } from '@/lib/mock-data';

export default function FixturesPage() {
  const upcomingFixtures = fixtures.filter(f => f.status === 'upcoming');

  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Upcoming <span className="text-accent">Fixtures</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Check out all the exciting matches coming up in the tournament
            </p>
          </div>

          {/* Fixtures List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingFixtures.length > 0 ? (
              upcomingFixtures.map(fixture => (
                <FixtureCard key={fixture.id} fixture={fixture} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-2xl text-muted-foreground">No upcoming fixtures</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
