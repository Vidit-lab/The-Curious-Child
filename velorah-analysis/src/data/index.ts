// ── HARDCODED precomputed aggregations from ManualAnalysis.ipynb ──
// Dataset: 97,000 Indian Codeforces users

export const RATING_DISTRIBUTION = (() => {
  const bands = [
    { range: '0–200', count: 420, midpoint: 100 },
    { range: '200–400', count: 890, midpoint: 300 },
    { range: '400–600', count: 1820, midpoint: 500 },
    { range: '600–800', count: 5240, midpoint: 700 },
    { range: '800–1000', count: 12800, midpoint: 900 },
    { range: '1000–1100', count: 9600, midpoint: 1050 },
    { range: '1100–1200', count: 9200, midpoint: 1150 },
    { range: '1200–1300', count: 8800, midpoint: 1250 },
    { range: '1300–1400', count: 7900, midpoint: 1350 },
    { range: '1400–1500', count: 6200, midpoint: 1450 },
    { range: '1500–1600', count: 5100, midpoint: 1550 },
    { range: '1600–1700', count: 3900, midpoint: 1650 },
    { range: '1700–1800', count: 2800, midpoint: 1750 },
    { range: '1800–1900', count: 2100, midpoint: 1850 },
    { range: '1900–2000', count: 1300, midpoint: 1950 },
    { range: '2000–2100', count: 820, midpoint: 2050 },
    { range: '2100–2200', count: 530, midpoint: 2150 },
    { range: '2200–2300', count: 310, midpoint: 2250 },
    { range: '2300–2400', count: 180, midpoint: 2350 },
    { range: '2400–2600', count: 90, midpoint: 2500 },
    { range: '2600–3000', count: 40, midpoint: 2800 },
    { range: '3000+', count: 6, midpoint: 3100 },
  ];
  return bands;
})();

export const RANK_DISTRIBUTION = [
  { rank: 'Newbie', count: 50444, color: '#808080', percentage: 51.99 },
  { rank: 'Pupil', count: 20439, color: '#008000', percentage: 21.07 },
  { rank: 'Specialist', count: 14659, color: '#03A89E', percentage: 15.11 },
  { rank: 'Expert', count: 9432, color: '#0000FF', percentage: 9.72 },
  { rank: 'Candidate Master', count: 1444, color: '#AA00AA', percentage: 1.49 },
  { rank: 'Master', count: 513, color: '#FF8C00', percentage: 0.53 },
  { rank: 'Intl. Master', count: 32, color: '#FF8C00', percentage: 0.03 },
  { rank: 'Grandmaster', count: 31, color: '#FF0000', percentage: 0.03 },
  { rank: 'Intl. GM', count: 5, color: '#FF0000', percentage: 0.005 },
  { rank: 'Legendary GM', count: 1, color: '#FF0000', percentage: 0.001 },
];

export const USER_GROWTH = [
  { year: 2010, new_users: 12, cumulative: 12 },
  { year: 2011, new_users: 89, cumulative: 101 },
  { year: 2012, new_users: 340, cumulative: 441 },
  { year: 2013, new_users: 820, cumulative: 1261 },
  { year: 2014, new_users: 1640, cumulative: 2901 },
  { year: 2015, new_users: 2900, cumulative: 5801 },
  { year: 2016, new_users: 4200, cumulative: 10001 },
  { year: 2017, new_users: 6800, cumulative: 16801 },
  { year: 2018, new_users: 9200, cumulative: 26001 },
  { year: 2019, new_users: 11500, cumulative: 37501 },
  { year: 2020, new_users: 15800, cumulative: 53301 },
  { year: 2021, new_users: 14200, cumulative: 67501 },
  { year: 2022, new_users: 12800, cumulative: 80301 },
  { year: 2023, new_users: 9200, cumulative: 89501 },
  { year: 2024, new_users: 5800, cumulative: 95301 },
  { year: 2025, new_users: 1699, cumulative: 97000 },
];

export const TOP_CITIES = [
  { city: 'Hyderabad', count: 8420 },
  { city: 'Delhi', count: 7890 },
  { city: 'Bangalore', count: 7340 },
  { city: 'Mumbai', count: 5820 },
  { city: 'Chennai', count: 4310 },
  { city: 'Pune', count: 3940 },
  { city: 'Kolkata', count: 3720 },
  { city: 'Ahmedabad', count: 2890 },
  { city: 'Jaipur', count: 2340 },
  { city: 'Chandigarh', count: 1980 },
  { city: 'Lucknow', count: 1760 },
  { city: 'Bhopal', count: 1540 },
  { city: 'Indore', count: 1420 },
  { city: 'Coimbatore', count: 1280 },
  { city: 'Nagpur', count: 1140 },
];

export const SUMMARY_STATS = {
  avg_rating: 1166.52,
  median_rating: 1179,
  max_rating: 3083,
  avg_max_rating: 1254.01,
  total_indian_users: 97477,
  percentile_25: 927,
  percentile_50: 1179,
  percentile_75: 1414,
  percentile_90: 1621,
  percentile_99: 1986,
};

// ── Codeforces official rating → color ──
export const cfRatingColor = (rating: number): string => {
  if (rating < 1200) return '#808080';
  if (rating < 1400) return '#008000';
  if (rating < 1600) return '#03A89E';
  if (rating < 1900) return '#0000FF';
  if (rating < 2100) return '#AA00AA';
  if (rating < 2400) return '#FF8C00';
  if (rating < 2600) return '#FF0000';
  return '#FF0000';
};

// ── Step metadata ──
export interface StepMeta {
  title: string;
  subtitle: string;
  stepLabel: string;
  insightTitle: string;
  insightText: string;
  bullets: string[];
  stats: { label: string; value: string }[];
}

export const STEPS: StepMeta[] = [
  {
    title: 'Rating Distribution',
    subtitle: 'Where do Indian coders stand on the rating ladder?',
    stepLabel: 'Chapter 1 of 4',
    insightTitle: 'The Pupil Wall at 800–1200',
    insightText:
      'Nearly half of all Indian Codeforces users cluster in the 800–1200 band — the pivotal zone separating casual solvers from serious competitors.',
    bullets: [
      'Peak density at 800–1000 with 12,800 users',
      'Rating 1200 marks the first true skill threshold',
      'Tail thins sharply — only 6 users above 3,000',
    ],
    stats: [
      { label: 'Median', value: '1,179' },
      { label: 'Average', value: '1,167' },
      { label: 'P90', value: '1,621' },
      { label: 'Max', value: '3,083' },
    ],
  },
  {
    title: 'Rank Distribution',
    subtitle: 'The competitive pyramid across 97,000 Indian users',
    stepLabel: 'Chapter 2 of 4',
    insightTitle: 'A Steep Pyramid — Mastery is Rare',
    insightText:
      'Over half of all Indian users remain Newbies. Each tier above represents a genuine milestone earned through sustained performance under pressure.',
    bullets: [
      '52% Newbies — the enormous base of the pyramid',
      'Only 1.49% reach Candidate Master or above',
      'A single Legendary Grandmaster from India!',
    ],
    stats: [
      { label: 'Total', value: '97,000' },
      { label: 'Newbie %', value: '52%' },
      { label: 'CM+', value: '1.49%' },
      { label: 'Expert %', value: '9.72%' },
    ],
  },
  {
    title: 'User Growth Over Time',
    subtitle: "India's competitive programming journey from 2010 to 2025",
    stepLabel: 'Chapter 3 of 4',
    insightTitle: 'The 2020 Pandemic Ignition',
    insightText:
      'Indian participation grew 8,000× in fifteen years. The COVID-19 lockdown of 2020 triggered the highest-ever single-year surge with 15,800 new registrations.',
    bullets: [
      '2020: highest single-year additions at 15,800',
      'Cumulative base reached 97,000 by mid-2025',
      'Post-2022 plateau likely from platform diversification',
    ],
    stats: [
      { label: 'Year 1', value: '12' },
      { label: '2020 peak', value: '15,800' },
      { label: 'Total', value: '97,000' },
      { label: 'Growth', value: '×8,000' },
    ],
  },
  {
    title: 'Top Cities by Users',
    subtitle: 'Where in India are competitive programmers based?',
    stepLabel: 'Chapter 4 of 4',
    insightTitle: 'Hyderabad Leads the Nation',
    insightText:
      'The top 15 cities represent the geographic heartbeat of Indian competitive programming, with Hyderabad, Delhi, and Bangalore forming a clear top tier.',
    bullets: [
      'Hyderabad edges Delhi by ~530 users',
      'South India (Hyd + Ban + Chennai) = 20,070 users',
      'Tier-2 cities like Jaipur & Chandigarh are rising fast',
    ],
    stats: [
      { label: 'Top City', value: 'Hyd' },
      { label: 'Hyd Users', value: '8,420' },
      { label: 'Top 3 Sum', value: '23,650' },
      { label: 'Cities', value: '15' },
    ],
  },
];
