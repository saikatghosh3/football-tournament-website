'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import { teams } from '@/lib/mock-data';

export default function StandingsPage() {
  const sortedTeams = [...teams].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    return b.goalsDifference - a.goalsDifference;
  });

  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              League <span className="text-accent">Standings</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Current season standings for the Community Football Championship
            </p>
          </div>

          {/* Standings Table */}
          <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50 bg-background/50">
                    <th className="px-4 py-4 text-left text-muted-foreground font-semibold text-sm">Pos</th>
                    <th className="px-4 py-4 text-left text-muted-foreground font-semibold text-sm">Team</th>
                    <th className="px-4 py-4 text-center text-muted-foreground font-semibold text-sm">P</th>
                    <th className="px-4 py-4 text-center text-muted-foreground font-semibold text-sm">W</th>
                    <th className="px-4 py-4 text-center text-muted-foreground font-semibold text-sm">D</th>
                    <th className="px-4 py-4 text-center text-muted-foreground font-semibold text-sm">L</th>
                    <th className="px-4 py-4 text-center text-muted-foreground font-semibold text-sm">GD</th>
                    <th className="px-4 py-4 text-center text-muted-foreground font-semibold text-sm">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedTeams.map((team, index) => (
                    <tr
                      key={team.id}
                      className="border-b border-border/30 hover:bg-background/50 transition-colors"
                    >
                      <td className="px-4 py-4 text-white font-bold">
                        {index + 1}
                        {index === 0 && <span className="text-accent ml-2">👑</span>}
                      </td>
                      <td className="px-4 py-4">
                        <Link href={`/teams/${team.id}`} className="flex items-center gap-3 hover:text-accent transition-colors">
                          <span className="text-2xl">{team.logo}</span>
                          <span className="text-white font-semibold">{team.name}</span>
                        </Link>
                      </td>
                      <td className="px-4 py-4 text-center text-muted-foreground">
                        {team.wins + team.draws + team.losses}
                      </td>
                      <td className="px-4 py-4 text-center text-green-400 font-semibold">{team.wins}</td>
                      <td className="px-4 py-4 text-center text-yellow-400 font-semibold">{team.draws}</td>
                      <td className="px-4 py-4 text-center text-red-400 font-semibold">{team.losses}</td>
                      <td className="px-4 py-4 text-center text-muted-foreground">
                        {team.goalsDifference > 0 ? '+' : ''}{team.goalsDifference}
                      </td>
                      <td className="px-4 py-4 text-center text-accent font-bold text-lg">{team.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-4">
              <p className="text-muted-foreground text-sm mb-1">P</p>
              <p className="text-white font-bold">Played</p>
            </div>
            <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-4">
              <p className="text-muted-foreground text-sm mb-1">W</p>
              <p className="text-white font-bold">Wins</p>
            </div>
            <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-4">
              <p className="text-muted-foreground text-sm mb-1">D</p>
              <p className="text-white font-bold">Draws</p>
            </div>
            <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-4">
              <p className="text-muted-foreground text-sm mb-1">GD</p>
              <p className="text-white font-bold">Goal Difference</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
