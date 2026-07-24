export const tournamentData = {
  season: 2024,
  name: "Community Football Championship",
  tagline: "Where Passion Meets Victory",
  champion: {
    name: "Phoenix United",
    logo: "Flame",
    photo: "/images/champion.jpg"
  },
  runnerUp: {
    name: "Thunder Strikers",
    logo: "Zap",
    photo: "/images/runner-up.jpg"
  },
  statistics: {
    totalMatches: 48,
    totalGoals: 156,
    totalAttendance: 12500,
    topScorer: "Marcus Johnson"
  }
};

export const teams = [
  {
    id: 1,
    name: "Phoenix United",
    logo: "Flame",
    captain: "Alex Thompson",
    founded: 2018,
    wins: 12,
    draws: 3,
    losses: 1,
    goalsDifference: 28,
    points: 39,
    players: [
      { id: 101, name: "Alex Thompson", position: "Goalkeeper", number: 1, photo: "/images/player1.jpg", matches: 16, goals: 0, assists: 0, saves: 87, ballClears: 145, chancesCreated: 2, missedChances: 0, yellowCards: 0, redCards: 0, motmAwards: 3, trophies: 1 },
      { id: 102, name: "Marcus Johnson", position: "Forward", number: 9, photo: "/images/player2.jpg", matches: 16, goals: 18, assists: 5, saves: 0, ballClears: 8, chancesCreated: 23, missedChances: 12, yellowCards: 2, redCards: 0, motmAwards: 5, trophies: 1 },
      { id: 103, name: "David Wilson", position: "Defender", number: 4, photo: "/images/player3.jpg", matches: 15, goals: 2, assists: 1, saves: 0, ballClears: 98, chancesCreated: 4, missedChances: 2, yellowCards: 1, redCards: 0, motmAwards: 1, trophies: 1 },
      { id: 104, name: "Chris Brown", position: "Midfielder", number: 8, photo: "/images/player4.jpg", matches: 16, goals: 5, assists: 8, saves: 0, ballClears: 42, chancesCreated: 34, missedChances: 8, yellowCards: 3, redCards: 0, motmAwards: 2, trophies: 1 },
      { id: 105, name: "Ryan Green", position: "Forward", number: 11, photo: "/images/player5.jpg", matches: 14, goals: 12, assists: 3, saves: 0, ballClears: 5, chancesCreated: 18, missedChances: 10, yellowCards: 1, redCards: 0, motmAwards: 2, trophies: 1 },
    ]
  },
  {
    id: 2,
    name: "Thunder Strikers",
    logo: "Zap",
    captain: "James Smith",
    founded: 2019,
    wins: 11,
    draws: 2,
    losses: 3,
    goalsDifference: 22,
    points: 35,
    players: [
      { id: 201, name: "James Smith", position: "Goalkeeper", number: 1, photo: "/images/player6.jpg", matches: 16, goals: 0, assists: 0, saves: 82, ballClears: 138, chancesCreated: 1, missedChances: 0, yellowCards: 0, redCards: 0, motmAwards: 2, trophies: 0 },
      { id: 202, name: "Tom Harris", position: "Forward", number: 9, photo: "/images/player7.jpg", matches: 16, goals: 14, assists: 4, saves: 0, ballClears: 6, chancesCreated: 20, missedChances: 11, yellowCards: 2, redCards: 0, motmAwards: 4, trophies: 0 },
      { id: 203, name: "Mike Taylor", position: "Defender", number: 5, photo: "/images/player8.jpg", matches: 15, goals: 1, assists: 0, saves: 0, ballClears: 92, chancesCreated: 3, missedChances: 1, yellowCards: 2, redCards: 0, motmAwards: 0, trophies: 0 },
      { id: 204, name: "Kevin White", position: "Midfielder", number: 7, photo: "/images/player9.jpg", matches: 16, goals: 4, assists: 6, saves: 0, ballClears: 38, chancesCreated: 31, missedChances: 7, yellowCards: 1, redCards: 0, motmAwards: 1, trophies: 0 },
      { id: 205, name: "Jake Davis", position: "Forward", number: 10, photo: "/images/player10.jpg", matches: 13, goals: 9, assists: 2, saves: 0, ballClears: 4, chancesCreated: 14, missedChances: 8, yellowCards: 1, redCards: 0, motmAwards: 1, trophies: 0 },
    ]
  },
  {
    id: 3,
    name: "Dragon Force",
    logo: "Swords",
    captain: "Kevin Lee",
    founded: 2017,
    wins: 10,
    draws: 3,
    losses: 3,
    goalsDifference: 18,
    points: 33,
    players: [
      { id: 301, name: "Kevin Lee", position: "Goalkeeper", number: 1, photo: "/images/player11.jpg", matches: 16, goals: 0, assists: 0, saves: 79, ballClears: 132, chancesCreated: 1, missedChances: 0, yellowCards: 1, redCards: 0, motmAwards: 2, trophies: 1 },
      { id: 302, name: "Danny Brown", position: "Forward", number: 9, photo: "/images/player12.jpg", matches: 16, goals: 11, assists: 3, saves: 0, ballClears: 7, chancesCreated: 19, missedChances: 9, yellowCards: 0, redCards: 0, motmAwards: 3, trophies: 1 },
      { id: 303, name: "Patrick Murphy", position: "Defender", number: 3, photo: "/images/player13.jpg", matches: 16, goals: 3, assists: 1, saves: 0, ballClears: 95, chancesCreated: 5, missedChances: 3, yellowCards: 2, redCards: 0, motmAwards: 1, trophies: 1 },
      { id: 304, name: "Sean Miller", position: "Midfielder", number: 6, photo: "/images/player14.jpg", matches: 16, goals: 3, assists: 7, saves: 0, ballClears: 35, chancesCreated: 28, missedChances: 6, yellowCards: 1, redCards: 0, motmAwards: 2, trophies: 1 },
      { id: 305, name: "Joe Anderson", position: "Defender", number: 2, photo: "/images/player15.jpg", matches: 14, goals: 0, assists: 0, saves: 0, ballClears: 87, chancesCreated: 2, missedChances: 0, yellowCards: 3, redCards: 1, motmAwards: 0, trophies: 1 },
    ]
  },
  {
    id: 4,
    name: "Silver Eagles",
    logo: "Bird",
    captain: "Robert Clark",
    founded: 2020,
    wins: 9,
    draws: 2,
    losses: 5,
    goalsDifference: 12,
    points: 29,
    players: [
      { id: 401, name: "Robert Clark", position: "Goalkeeper", number: 1, photo: "/images/player16.jpg", matches: 16, goals: 0, assists: 0, saves: 74, ballClears: 125, chancesCreated: 0, missedChances: 0, yellowCards: 0, redCards: 0, motmAwards: 1, trophies: 0 },
      { id: 402, name: "Eric Johnson", position: "Forward", number: 9, photo: "/images/player17.jpg", matches: 16, goals: 8, assists: 2, saves: 0, ballClears: 5, chancesCreated: 15, missedChances: 10, yellowCards: 2, redCards: 0, motmAwards: 2, trophies: 0 },
      { id: 403, name: "Tom Lewis", position: "Defender", number: 4, photo: "/images/player18.jpg", matches: 16, goals: 2, assists: 0, saves: 0, ballClears: 89, chancesCreated: 3, missedChances: 1, yellowCards: 1, redCards: 0, motmAwards: 0, trophies: 0 },
      { id: 404, name: "Mark Garcia", position: "Midfielder", number: 8, photo: "/images/player19.jpg", matches: 16, goals: 2, assists: 5, saves: 0, ballClears: 32, chancesCreated: 25, missedChances: 5, yellowCards: 2, redCards: 0, motmAwards: 1, trophies: 0 },
      { id: 405, name: "Paul Rodriguez", position: "Forward", number: 11, photo: "/images/player20.jpg", matches: 15, goals: 6, assists: 1, saves: 0, ballClears: 4, chancesCreated: 11, missedChances: 7, yellowCards: 1, redCards: 0, motmAwards: 1, trophies: 0 },
    ]
  },
  {
    id: 5,
    name: "Lion Kings",
    logo: "Crown",
    captain: "William Martinez",
    founded: 2016,
    wins: 8,
    draws: 3,
    losses: 5,
    goalsDifference: 8,
    points: 27,
    players: [
      { id: 501, name: "William Martinez", position: "Goalkeeper", number: 1, photo: "/images/player21.jpg", matches: 16, goals: 0, assists: 0, saves: 71, ballClears: 118, chancesCreated: 1, missedChances: 0, yellowCards: 0, redCards: 0, motmAwards: 1, trophies: 0 },
      { id: 502, name: "Carlos Sanchez", position: "Forward", number: 9, photo: "/images/player22.jpg", matches: 16, goals: 7, assists: 1, saves: 0, ballClears: 3, chancesCreated: 12, missedChances: 8, yellowCards: 1, redCards: 0, motmAwards: 1, trophies: 0 },
      { id: 503, name: "Luis Hernandez", position: "Defender", number: 5, photo: "/images/player23.jpg", matches: 16, goals: 1, assists: 0, saves: 0, ballClears: 85, chancesCreated: 2, missedChances: 1, yellowCards: 2, redCards: 0, motmAwards: 0, trophies: 0 },
      { id: 504, name: "Diego Lopez", position: "Midfielder", number: 7, photo: "/images/player24.jpg", matches: 16, goals: 1, assists: 4, saves: 0, ballClears: 28, chancesCreated: 20, missedChances: 4, yellowCards: 1, redCards: 0, motmAwards: 0, trophies: 0 },
      { id: 505, name: "Miguel Gonzalez", position: "Forward", number: 10, photo: "/images/player25.jpg", matches: 15, goals: 5, assists: 0, saves: 0, ballClears: 2, chancesCreated: 8, missedChances: 6, yellowCards: 0, redCards: 0, motmAwards: 0, trophies: 0 },
    ]
  }
];

export const fixtures = [
  { id: 1, homeTeamId: 1, awayTeamId: 2, date: "2024-02-15", time: "19:00", venue: "Central Stadium", status: "upcoming" },
  { id: 2, homeTeamId: 3, awayTeamId: 4, date: "2024-02-15", time: "20:30", venue: "North Ground", status: "upcoming" },
  { id: 3, homeTeamId: 5, awayTeamId: 1, date: "2024-02-18", time: "18:00", venue: "South Field", status: "upcoming" },
  { id: 4, homeTeamId: 2, awayTeamId: 3, date: "2024-02-18", time: "19:30", venue: "East Park", status: "upcoming" },
  { id: 5, homeTeamId: 4, awayTeamId: 5, date: "2024-02-20", time: "19:00", venue: "West Arena", status: "upcoming" },
];

export const matchResults = [
  {
    id: 1,
    homeTeamId: 1,
    awayTeamId: 2,
    homeScore: 3,
    awayScore: 1,
    date: "2024-01-20",
    venue: "Central Stadium",
    manOfTheMatch: 102,
    yellowCards: [102, 203],
    redCards: [],
    goals: [
      { playerId: 102, playerName: "Marcus Johnson", teamId: 1, minute: 15, type: "goal" },
      { playerId: 102, playerName: "Marcus Johnson", teamId: 1, minute: 32, type: "goal" },
      { playerId: 104, playerName: "Chris Brown", teamId: 1, minute: 65, type: "goal" },
      { playerId: 202, playerName: "Tom Harris", teamId: 2, minute: 45, type: "goal" },
    ],
    playerStats: [
      { playerId: 102, playerName: "Marcus Johnson", teamId: 1, position: "Forward", goals: 2, assists: 1, clearances: 0, chancesCreated: 3, missedChances: 1 },
      { playerId: 104, playerName: "Chris Brown", teamId: 1, position: "Midfielder", goals: 1, assists: 0, clearances: 2, chancesCreated: 2, missedChances: 0 },
      { playerId: 101, playerName: "Alex Thompson", teamId: 1, position: "Goalkeeper", goals: 0, assists: 0, clearances: 5, chancesCreated: 0, missedChances: 0 },
      { playerId: 202, playerName: "Tom Harris", teamId: 2, position: "Forward", goals: 1, assists: 0, clearances: 0, chancesCreated: 1, missedChances: 2 },
      { playerId: 201, playerName: "James Smith", teamId: 2, position: "Goalkeeper", goals: 0, assists: 0, clearances: 4, chancesCreated: 0, missedChances: 0 },
    ]
  },
  {
    id: 2,
    homeTeamId: 3,
    awayTeamId: 5,
    homeScore: 2,
    awayScore: 2,
    date: "2024-01-21",
    venue: "North Ground",
    manOfTheMatch: 302,
    yellowCards: [305, 502],
    redCards: [],
    goals: [
      { playerId: 302, playerName: "Danny Brown", teamId: 3, minute: 20, type: "goal" },
      { playerId: 304, playerName: "Sean Miller", teamId: 3, minute: 58, type: "goal" },
      { playerId: 502, playerName: "Carlos Sanchez", teamId: 5, minute: 35, type: "goal" },
      { playerId: 505, playerName: "Miguel Gonzalez", teamId: 5, minute: 72, type: "goal" },
    ],
    playerStats: [
      { playerId: 302, playerName: "Danny Brown", teamId: 3, position: "Forward", goals: 1, assists: 1, clearances: 0, chancesCreated: 2, missedChances: 1 },
      { playerId: 502, playerName: "Carlos Sanchez", teamId: 5, position: "Forward", goals: 1, assists: 0, clearances: 0, chancesCreated: 0, missedChances: 3 },
    ]
  }
];

export const tournamentHistory = [
  {
    year: 2023,
    champion: "Dragon Force",
    runnerUp: "Phoenix United",
    topScorer: "Danny Brown",
    bestPlayer: "Kevin Lee",
    bestGoalkeeper: "Kevin Lee",
    totalMatches: 45,
    totalGoals: 152,
  },
  {
    year: 2022,
    champion: "Silver Eagles",
    runnerUp: "Lion Kings",
    topScorer: "Eric Johnson",
    bestPlayer: "Robert Clark",
    bestGoalkeeper: "Robert Clark",
    totalMatches: 42,
    totalGoals: 148,
  },
  {
    year: 2021,
    champion: "Thunder Strikers",
    runnerUp: "Dragon Force",
    topScorer: "Tom Harris",
    bestPlayer: "James Smith",
    bestGoalkeeper: "James Smith",
    totalMatches: 40,
    totalGoals: 140,
  },
  {
    year: 2020,
    champion: "Phoenix United",
    runnerUp: "Silver Eagles",
    topScorer: "Marcus Johnson",
    bestPlayer: "Alex Thompson",
    bestGoalkeeper: "Alex Thompson",
    totalMatches: 38,
    totalGoals: 135,
  },
];

export const awards = [
  { title: "Champion", team: "Phoenix United", logo: "Trophy", color: "from-yellow-500 to-orange-500" },
  { title: "Runner-up", team: "Thunder Strikers", logo: "Medal", color: "from-gray-400 to-gray-600" },
  { title: "Top Scorer", player: "Marcus Johnson", logo: "Target", color: "from-green-500 to-emerald-600" },
  { title: "Best Goalkeeper", player: "Alex Thompson", logo: "Hand", color: "from-blue-500 to-cyan-600" },
  { title: "Player of the Tournament", player: "Marcus Johnson", logo: "Star", color: "from-purple-500 to-pink-600" },
  { title: "Young Player of the Tournament", player: "Jake Davis", logo: "Sparkles", color: "from-orange-400 to-red-500" },
];

export const galleryImages = [
  { id: 1, title: "Opening Ceremony", category: "tournament", image: "/images/gallery1.jpg" },
  { id: 2, title: "Phoenix vs Thunder", category: "match", image: "/images/gallery2.jpg" },
  { id: 3, title: "Goal Celebration", category: "match", image: "/images/gallery3.jpg" },
  { id: 4, title: "Championship Trophy", category: "tournament", image: "/images/gallery4.jpg" },
  { id: 5, title: "Team Photo", category: "tournament", image: "/images/gallery5.jpg" },
  { id: 6, title: "Victory Celebration", category: "celebration", image: "/images/gallery6.jpg" },
  { id: 7, title: "Crowd Excitement", category: "tournament", image: "/images/gallery7.jpg" },
  { id: 8, title: "Final Match", category: "match", image: "/images/gallery8.jpg" },
];

// Calculate player ratings based on the comprehensive rating system
function calculatePlayerRating(player: any, team: any): number {
  let rating = 0;

  // Goals
  rating += (player.goals || 0) * 2;

  // Assists
  rating += (player.assists || 0) * 1.5;

  // Goalkeeper saves
  if (player.saves) {
    rating += (player.saves || 0) * 0.15;
  }

  // Ball clearances (defenders)
  rating += (player.ballClears || 0) * 0.1;

  // Chances created
  rating += (player.chancesCreated || 0) * 0.15;

  // Missed chances
  rating -= (player.missedChances || 0) * 0.15;

  // Man of the Match awards
  rating += (player.motmAwards || 0) * 3;

  // Yellow/Red cards
  rating -= (player.yellowCards || 0) * 2;
  rating -= (player.redCards || 0) * 5;

  // Team bonuses
  if (team.wins) {
    rating += (team.wins || 0) * 0.5;
  }

  // Captain bonus
  if (player.isTeamCaptain) {
    rating += 5;
  }

  return Math.max(0, rating);
}

// Create player rankings
function createPlayerRankings() {
  const allPlayers: any[] = [];

  teams.forEach(team => {
    team.players.forEach(player => {
      const rating = calculatePlayerRating(player, team);
      allPlayers.push({
        ...player,
        teamName: team.name,
        teamId: team.id,
        rating: parseFloat(rating.toFixed(2)),
        isTeamCaptain: player.name === team.captain,
      });
    });
  });

  return allPlayers.sort((a, b) => b.rating - a.rating);
}

export const playerRankings = createPlayerRankings();

// Get top players by category
export function getTopPlayers(category: string, limit: number = 20) {
  switch (category) {
    case 'overall':
      return playerRankings.slice(0, limit);
    case 'goalscorers':
      return [...playerRankings]
        .sort((a, b) => (b.goals || 0) - (a.goals || 0))
        .slice(0, limit);
    case 'assists':
      return [...playerRankings]
        .sort((a, b) => (b.assists || 0) - (a.assists || 0))
        .slice(0, limit);
    case 'goalkeepers':
      return [...playerRankings]
        .filter(p => p.position === 'Goalkeeper')
        .sort((a, b) => (b.saves || 0) - (a.saves || 0))
        .slice(0, limit);
    case 'defenders':
      return [...playerRankings]
        .filter(p => p.position === 'Defender')
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit);
    default:
      return playerRankings.slice(0, limit);
  }
}

export const contactInfo = {
  address: "123 Football Stadium Road, City Center, SC 12345",
  phone: "+1 (555) 123-4567",
  email: "info@communityfootball.com",
  facebook: "https://facebook.com/communityfootballchampionship",
  instagram: "https://instagram.com/communityfootballchampionship",
};
