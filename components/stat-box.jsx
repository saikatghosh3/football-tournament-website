'use client';

export default function StatBox({ icon, label, value, color = 'accent' }) {
  return (
    <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/20">
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl">{icon}</span>
        <div className={`w-2 h-8 bg-${color} rounded-full`}></div>
      </div>
      <p className="text-muted-foreground text-sm mb-1">{label}</p>
      <p className={`text-3xl font-bold text-${color}`}>{value}</p>
    </div>
  );
}
