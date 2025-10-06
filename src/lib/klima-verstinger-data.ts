export interface KlimaVerstinger {
  rank: number
  country: string
  co2PerCapita: number // tons CO2 per person per year
  population: number // in millions
  totalEmissions: number // total CO2 emissions in million tons
  flag: string // emoji flag
}

export const klimaVerstingerData: KlimaVerstinger[] = [
  {
    rank: 1,
    country: 'Qatar',
    co2PerCapita: 37.3,
    population: 2.9,
    totalEmissions: 108.2,
    flag: '🇶🇦'
  },
  {
    rank: 2,
    country: 'Kuwait',
    co2PerCapita: 25.2,
    population: 4.3,
    totalEmissions: 108.4,
    flag: '🇰🇼'
  },
  {
    rank: 3,
    country: 'Bahrain',
    co2PerCapita: 23.4,
    population: 1.7,
    totalEmissions: 39.8,
    flag: '🇧🇭'
  },
  {
    rank: 4,
    country: 'Trinidad og Tobago',
    co2PerCapita: 21.3,
    population: 1.4,
    totalEmissions: 29.8,
    flag: '🇹🇹'
  },
  {
    rank: 5,
    country: 'De forente arabiske emirater',
    co2PerCapita: 20.7,
    population: 9.9,
    totalEmissions: 204.9,
    flag: '🇦🇪'
  },
  {
    rank: 6,
    country: 'Saudi-Arabia',
    co2PerCapita: 18.5,
    population: 35.0,
    totalEmissions: 647.5,
    flag: '🇸🇦'
  },
  {
    rank: 7,
    country: 'Australia',
    co2PerCapita: 15.4,
    population: 25.7,
    totalEmissions: 395.8,
    flag: '🇦🇺'
  },
  {
    rank: 8,
    country: 'USA',
    co2PerCapita: 14.2,
    population: 331.9,
    totalEmissions: 4713.0,
    flag: '🇺🇸'
  },
  {
    rank: 9,
    country: 'Canada',
    co2PerCapita: 14.2,
    population: 38.2,
    totalEmissions: 542.4,
    flag: '🇨🇦'
  },
  {
    rank: 10,
    country: 'Brunei',
    co2PerCapita: 13.4,
    population: 0.4,
    totalEmissions: 5.4,
    flag: '🇧🇳'
  },
  {
    rank: 11,
    country: 'Luxembourg',
    co2PerCapita: 13.0,
    population: 0.6,
    totalEmissions: 7.8,
    flag: '🇱🇺'
  },
  {
    rank: 12,
    country: 'Oman',
    co2PerCapita: 12.3,
    population: 5.1,
    totalEmissions: 62.7,
    flag: '🇴🇲'
  },
  {
    rank: 13,
    country: 'Kazakhstan',
    co2PerCapita: 11.6,
    population: 19.4,
    totalEmissions: 225.0,
    flag: '🇰🇿'
  },
  {
    rank: 14,
    country: 'Mongolia',
    co2PerCapita: 11.1,
    population: 3.3,
    totalEmissions: 36.6,
    flag: '🇲🇳'
  },
  {
    rank: 15,
    country: 'Russland',
    co2PerCapita: 10.8,
    population: 144.1,
    totalEmissions: 1556.3,
    flag: '🇷🇺'
  },
  {
    rank: 16,
    country: 'Sør-Korea',
    co2PerCapita: 10.6,
    population: 51.8,
    totalEmissions: 549.0,
    flag: '🇰🇷'
  },
  {
    rank: 17,
    country: 'Estland',
    co2PerCapita: 10.4,
    population: 1.3,
    totalEmissions: 13.5,
    flag: '🇪🇪'
  },
  {
    rank: 18,
    country: 'Taiwan',
    co2PerCapita: 10.3,
    population: 23.6,
    totalEmissions: 243.1,
    flag: '🇹🇼'
  },
  {
    rank: 19,
    country: 'Tsjekkia',
    co2PerCapita: 9.8,
    population: 10.7,
    totalEmissions: 104.9,
    flag: '🇨🇿'
  },
  {
    rank: 20,
    country: 'Nederland',
    co2PerCapita: 9.6,
    population: 17.4,
    totalEmissions: 167.0,
    flag: '🇳🇱'
  }
]
