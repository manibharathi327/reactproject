export const MOVIES = [
  { id: "m1", title: "Crimson Tide City", type: "Movie", image: "https://picsum.photos/seed/crimsontide-poster/300/450" },
  { id: "m2", title: "Northern Drift", type: "Movie", image: "https://picsum.photos/seed/northerndrift-poster/300/450" },
  { id: "m3", title: "Glass Horizon", type: "Movie", image: "https://picsum.photos/seed/glasshorizon-poster/300/450" },
  { id: "m4", title: "Velvet Static", type: "Movie", image: "https://picsum.photos/seed/velvetstatic-poster/300/450" },
  { id: "m5", title: "Paper Tigers", type: "Movie", image: "https://picsum.photos/seed/papertigers-poster/300/450" },
  { id: "m6", title: "Rust Belt", type: "Movie", image: "https://picsum.photos/seed/rustbelt-poster/300/450" },
  { id: "m7", title: "Faultline", type: "Movie", image: "https://picsum.photos/seed/faultline-poster/300/450" },
];

export const SERIES = [
  { id: "s1", title: "Midnight Ferry", type: "Series", seasons: 3, image: "https://picsum.photos/seed/midnightferry-poster/300/450", progress: 62 },
  { id: "s2", title: "Salt & Smoke", type: "Series", seasons: 2, image: "https://picsum.photos/seed/saltsmoke-poster/300/450", progress: 30 },
  { id: "s3", title: "Outer Counties", type: "Series", seasons: 4, image: "https://picsum.photos/seed/outercounties-poster/300/450", progress: 88 },
  { id: "s4", title: "Low Frequency", type: "Series", seasons: 1, image: "https://picsum.photos/seed/lowfrequency-poster/300/450", progress: 14 },
  { id: "s5", title: "Quiet Machinery", type: "Series", seasons: 2, image: "https://picsum.photos/seed/quietmachinery-poster/300/450" },
  { id: "s6", title: "Wire & Bone", type: "Series", seasons: 5, image: "https://picsum.photos/seed/wirebone-poster/300/450" },
  { id: "s7", title: "The Quiet Year", type: "Series", seasons: 1, image: "https://picsum.photos/seed/quietyear-poster/300/450" },
];
export const TRENDING_REAL = [
  { id: "tt15239678", title: "Dune: Part Two", image: "https://picsum.photos/seed/dunepart2/300/450", imdbUrl: "https://www.playimdb.com/title/tt15239678/" },
  { id: "tt6263850", title: "Deadpool & Wolverine", image: "https://picsum.photos/seed/deadpoolwolverine/300/450", imdbUrl: "https://www.playimdb.com/title/tt6263850/" },
  { id: "tt1517268", title: "Barbie", image: "https://picsum.photos/seed/barbiefilm/300/450", imdbUrl: "https://www.playimdb.com/title/tt1517268/" },
  { id: "tt15398776", title: "Oppenheimer", image: "https://picsum.photos/seed/oppenheimerfilm/300/450", imdbUrl: "https://www.playimdb.com/title/tt15398776/" },
  { id: "tt9362722", title: "Spider-Man: Across the Spider-Verse", image: "https://picsum.photos/seed/spiderversefilm/300/450", imdbUrl: "https://www.playimdb.com/title/tt9362722/" },
];
export const ROWS = [
  { title: "Trending now", items: TRENDING_REAL, linkToImdb: true },
  { title: "TV Series", items: SERIES },
  { title: "Movies", items: MOVIES },
  { title: "Continue watching", items: SERIES.filter((s) => s.progress != null) },
];
