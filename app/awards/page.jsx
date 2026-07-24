'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { awards } from '@/lib/mock-data';
import { getIcon } from '@/lib/icons';

export default function AwardsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Tournament <span className="text-accent">Awards</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Season 2024 championship awards and honors
            </p>
          </div>

          {/* Awards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <div
                key={index}
                className={`group cursor-pointer bg-gradient-to-br ${award.color} rounded-lg p-8 text-white hover:shadow-2xl transition-all transform hover:-translate-y-2`}
              >
                {/* Award Icon */}
                <div className="flex justify-center mb-6 transform group-hover:scale-110 transition-transform text-white">
                  {getIcon(award.logo, { className: "w-12 h-12" })}
                </div>

                {/* Award Title */}
                <h2 className="text-3xl font-bold mb-2">{award.title}</h2>

                {/* Winner */}
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mt-4">
                  <p className="text-sm opacity-90 mb-1">Winner</p>
                  <p className="text-2xl font-bold">{award.player || award.team}</p>
                </div>

                {/* Decoration */}
                <div className="mt-6 flex gap-1">
                  <div className="flex-1 h-1 bg-white/30 rounded-full"></div>
                  <div className="flex-1 h-1 bg-white/30 rounded-full"></div>
                  <div className="flex-1 h-1 bg-white/30 rounded-full"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info Section */}
          <div className="mt-16 bg-gradient-to-r from-accent/20 to-primary/20 border border-accent/30 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">How Awards Are Determined</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Awards are determined by a comprehensive rating system that considers goals, assists, saves, defensive actions, and team performance. Additional honors are given for outstanding individual performances and tournament achievements.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
