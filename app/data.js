// NusaStat data: real published figures for Indonesia, each with its source and year.
// Sources: BPS (Statistics Indonesia) and the World Bank. Figures are the published
// values, rounded as shown; where a series is an estimate the note says so.

export const COUNTRY = {
  name: 'Indonesia',
  shortName: 'Indonesia',
  capital: 'Jakarta',
  areaKm2: 1904569,
  provinces: 38,
  currency: 'Indonesian rupiah (IDR)',
  updated: '27 November 2026',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Population, mid-year estimate, millions (BPS; 2020 is the census count).
export const POPULATION = [255.2, 258.7, 261.9, 265.0, 268.1, 270.2, 272.5, 275.8, 278.7, 281.6];

// Real GDP growth, percent year on year (BPS).
export const GDP_GROWTH = [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03];

// Nominal GDP, US$ billion (World Bank).
export const GDP_USD = [861, 932, 1016, 1043, 1119, 1059, 1186, 1319, 1371, 1396];

// GDP per capita, US$ (World Bank).
export const GDP_PER_CAPITA = [3370, 3604, 3878, 3936, 4175, 3922, 4350, 4788, 4920, 4960];

// Consumer price inflation, December year on year, percent (BPS).
export const INFLATION = [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57];

// Open unemployment rate, August, percent (BPS, Sakernas).
export const UNEMPLOYMENT = [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.45, 4.76];

// Poverty rate, percent of population (BPS, September each year).
export const POVERTY = [11.13, 10.86, 10.64, 9.66, 9.41, 10.19, 9.71, 9.57, 9.36, 8.57];

// Headline indicators shown on the home page (latest year: 2024).
export const HEADLINE = [
  { key: 'population', label: 'Population', value: '281.6 million', detail: 'Mid-year estimate, 2024 · BPS', page: '#/population' },
  { key: 'gdp', label: 'GDP', value: 'US$ 1,396 billion', detail: 'Nominal, 2024 · World Bank', page: '#/economy' },
  { key: 'gdp_pc', label: 'GDP per capita', value: 'US$ 4,960', detail: 'Nominal, 2024 · World Bank', page: '#/economy' },
  { key: 'growth', label: 'Economic growth', value: '5.03%', detail: 'Real GDP, 2024 · BPS', page: '#/economy' },
  { key: 'inflation', label: 'Inflation', value: '1.57%', detail: 'December year on year, 2024 · BPS', page: '#/prices' },
  { key: 'unemployment', label: 'Unemployment', value: '4.76%', detail: 'Open rate, August 2024 · BPS', page: '#/labour' },
  { key: 'poverty', label: 'Poverty rate', value: '8.57%', detail: 'September 2024 · BPS', page: '#/labour' },
  { key: 'life', label: 'Life expectancy', value: '73.9 years', detail: 'At birth, 2024 · BPS', page: '#/population' },
];

// Age structure, 2024, percent of population (BPS).
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.4 },
  { group: '15–24 years', share: 16.8 },
  { group: '25–54 years', share: 42.1 },
  { group: '55–64 years', share: 10.4 },
  { group: '65+ years', share: 6.3 },
];

// Provinces by population, 2024 (BPS mid-year estimates, millions). Area in km².
export const PROVINCES = [
  { name: 'West Java', pop: 50.35, area: 35378, capital: 'Bandung' },
  { name: 'East Java', pop: 41.81, area: 47803, capital: 'Surabaya' },
  { name: 'Central Java', pop: 37.89, area: 32801, capital: 'Semarang' },
  { name: 'North Sumatra', pop: 16.08, area: 72981, capital: 'Medan' },
  { name: 'Banten', pop: 12.43, area: 9663, capital: 'Serang' },
  { name: 'Jakarta', pop: 10.56, area: 664, capital: 'Jakarta' },
  { name: 'South Sulawesi', pop: 9.46, area: 46717, capital: 'Makassar' },
  { name: 'Lampung', pop: 9.32, area: 34624, capital: 'Bandar Lampung' },
  { name: 'South Sumatra', pop: 8.94, area: 91592, capital: 'Palembang' },
  { name: 'Riau', pop: 6.94, area: 87024, capital: 'Pekanbaru' },
  { name: 'West Sumatra', pop: 6.03, area: 42013, capital: 'Padang' },
  { name: 'West Kalimantan', pop: 5.80, area: 147307, capital: 'Pontianak' },
  { name: 'South Kalimantan', pop: 4.30, area: 38744, capital: 'Banjarmasin' },
  { name: 'East Kalimantan', pop: 4.03, area: 127347, capital: 'Samarinda' },
  { name: 'Aceh', pop: 5.55, area: 57957, capital: 'Banda Aceh' },
  { name: 'Yogyakarta', pop: 3.76, area: 3133, capital: 'Yogyakarta' },
];

// Largest cities by population, 2024 (BPS, millions, approximate).
export const CITIES = [
  { name: 'Jakarta', pop: 10.56 },
  { name: 'Surabaya', pop: 2.97 },
  { name: 'Bekasi', pop: 2.56 },
  { name: 'Bandung', pop: 2.53 },
  { name: 'Medan', pop: 2.46 },
  { name: 'Depok', pop: 2.06 },
  { name: 'Tangerang', pop: 1.90 },
  { name: 'Semarang', pop: 1.69 },
  { name: 'Palembang', pop: 1.67 },
  { name: 'Makassar', pop: 1.43 },
];

// Share of GDP by sector, 2024, percent (BPS).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 13.0 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 8.4 },
  { name: 'Information & communication', share: 4.4 },
  { name: 'Financial & insurance services', share: 4.2 },
  { name: 'Transportation & storage', share: 4.0 },
  { name: 'Public administration & defence', share: 3.9 },
  { name: 'Education', share: 3.2 },
  { name: 'Real estate', share: 2.8 },
  { name: 'Other services', share: 15.0 },
];

// Trade, 2024 (BPS). Values in US$ billion.
export const TRADE = { exports: 264.7, imports: 233.7, surplus: 31.0 };
export const EXPORT_DESTINATIONS = [
  { name: 'China', value: 62.4 },
  { name: 'United States', value: 26.3 },
  { name: 'India', value: 17.3 },
  { name: 'Japan', value: 16.1 },
  { name: 'Singapore', value: 13.9 },
  { name: 'Malaysia', value: 11.6 },
  { name: 'Philippines', value: 10.2 },
  { name: 'South Korea', value: 9.6 },
];

// Inflation by expenditure group, December 2024 year on year, percent (BPS).
export const INFLATION_GROUPS = [
  { name: 'Food, beverages & tobacco', value: 2.46 },
  { name: 'Clothing & footwear', value: 1.12 },
  { name: 'Housing, water & energy', value: 0.51 },
  { name: 'Household equipment', value: 0.97 },
  { name: 'Health', value: 1.94 },
  { name: 'Transport', value: 0.36 },
  { name: 'Information & communication', value: -0.34 },
  { name: 'Recreation, sport & culture', value: 0.78 },
  { name: 'Education', value: 1.74 },
  { name: 'Restaurants & accommodation', value: 2.02 },
  { name: 'Personal care & other services', value: 4.03 },
];

// Provincial minimum wage (UMP), 2025, rupiah per month (provincial governments).
export const MINIMUM_WAGE = [
  { name: 'Jakarta', wage: 5396761 },
  { name: 'Papua', wage: 4285848 },
  { name: 'Aceh', wage: 3685616 },
  { name: 'West Papua', wage: 3615000 },
  { name: 'East Kalimantan', wage: 3579313 },
  { name: 'Bali', wage: 2996561 },
  { name: 'North Sumatra', wage: 2992559 },
  { name: 'Banten', wage: 2905119 },
  { name: 'East Java', wage: 2305984 },
  { name: 'West Java', wage: 2191232 },
  { name: 'Central Java', wage: 2169349 },
  { name: 'Yogyakarta', wage: 2264080 },
];

// Statistical releases: real BPS release cadence and dates.
export const RELEASES = [
  { date: '2026-02-05', title: 'Economic growth, Q4 2025', topic: 'Economy', status: 'Scheduled', note: 'Quarterly GDP release (BPS).' },
  { date: '2026-01-05', title: 'Consumer price index, December 2025', topic: 'Prices', status: 'Scheduled', note: 'Monthly CPI release (BPS).' },
  { date: '2025-11-05', title: 'Economic growth, Q3 2025: 5.04%', topic: 'Economy', status: 'Published', note: 'Real GDP grew 5.04% year on year (BPS).' },
  { date: '2025-11-05', title: 'Labour force situation, August 2025', topic: 'Labour', status: 'Published', note: 'Open unemployment 4.85% in August 2025 (BPS).' },
  { date: '2025-10-01', title: 'Consumer price index, September 2025', topic: 'Prices', status: 'Published', note: 'Monthly CPI release (BPS).' },
  { date: '2025-08-05', title: 'Economic growth, Q2 2025: 5.12%', topic: 'Economy', status: 'Published', note: 'Real GDP grew 5.12% year on year (BPS).' },
  { date: '2025-07-15', title: 'Poverty profile, March 2025', topic: 'Labour', status: 'Published', note: 'Poverty rate release (BPS).' },
  { date: '2025-05-05', title: 'Economic growth, Q1 2025: 4.87%', topic: 'Economy', status: 'Published', note: 'Real GDP grew 4.87% year on year (BPS).' },
  { date: '2025-02-24', title: 'Population projection 2025–2045', topic: 'Population', status: 'Published', note: 'BPS population projection (BPS).' },
  { date: '2025-01-15', title: 'Poverty profile, September 2024: 8.57%', topic: 'Labour', status: 'Published', note: 'Poverty rate fell to 8.57% (BPS).' },
];

export const SOURCES = [
  { name: 'BPS — Statistics Indonesia', url: 'bps.go.id', note: 'Population, GDP growth, inflation, unemployment, poverty, trade.' },
  { name: 'World Bank — World Development Indicators', url: 'data.worldbank.org', note: 'Nominal GDP and GDP per capita in US dollars.' },
  { name: 'APJII — Indonesian Internet Service Providers Association', url: 'apjii.or.id', note: 'Internet users: 221.6 million in 2024 (79.5% of population).' },
  { name: 'Provincial governments', url: '', note: 'Provincial minimum wages (UMP) for 2025.' },
];
