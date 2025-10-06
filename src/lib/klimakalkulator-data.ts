export interface KlimakalkulatorData {
  transport: {
    flyTimer: number // timer i lufta per år
    bilKm: number // km med bil per år
    bilType: 'bensin' | 'diesel' | 'hybrid' | 'elektrisk'
    kollektivTransport: number // timer per uke
  }
  mat: {
    kjottMaltider: number // antall kjøttmåltider per uke
    fiskMaltider: number // antall fiskmåltider per uke
    lokalMat: boolean // kjøper du lokalprodusert mat?
    matsvinn: number // prosent matsvinn (0-100)
  }
  bolig: {
    boligType: 'leilighet' | 'enebolig' | 'rekkehus'
    boligStorrelse: number // kvadratmeter
    oppvarmingType: 'elektrisitet' | 'olje' | 'gass' | 'ved' | 'varmepumpe'
    energimerking: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G'
    fornybarStrom: boolean
  }
  forbruk: {
    nyeKlaer: number // antall nye klær per måned
    elektronikk: number // nye elektroniske produkter per år
    gjenbruk: boolean // kjøper du brukt når mulig?
  }
}

export interface CO2Beregning {
  transport: number
  mat: number
  bolig: number
  forbruk: number
  total: number
}

export interface GjennomsnittData {
  transport: number
  mat: number
  bolig: number
  forbruk: number
  total: number
}

// Norske gjennomsnittsverdier (kg CO2 per år)
export const norskGjennomsnitt: GjennomsnittData = {
  transport: 2100, // ca 2.1 tonn
  mat: 1800, // ca 1.8 tonn
  bolig: 1500, // ca 1.5 tonn
  forbruk: 1100, // ca 1.1 tonn
  total: 6500 // ca 6.5 tonn total
}

// Utslippsfaktorer for beregninger
export const utslippsFaktorer = {
  transport: {
    fly: 150, // kg CO2 per time i lufta
    bil: {
      bensin: 0.18, // kg CO2 per km
      diesel: 0.16, // kg CO2 per km
      hybrid: 0.10, // kg CO2 per km
      elektrisk: 0.02 // kg CO2 per km (norsk strømmiks)
    },
    kollektiv: -50 // kg CO2 spart per time per uke (negativt = besparelse)
  },
  mat: {
    kjott: 7, // kg CO2 per måltid
    fisk: 2, // kg CO2 per måltid
    lokalMat: 0.8, // multiplikator (20% reduksjon)
    matsvinn: 0.01 // kg CO2 per prosent svinn per uke
  },
  bolig: {
    grunnforbruk: {
      leilighet: 800, // kg CO2 per år
      rekkehus: 1200,
      enebolig: 1600
    },
    perKvadratmeter: 15, // kg CO2 per m2 per år
    oppvarming: {
      elektrisitet: 1.0, // multiplikator
      olje: 2.5,
      gass: 2.0,
      ved: 0.1,
      varmepumpe: 0.6
    },
    energimerking: {
      A: 0.6, // multiplikator
      B: 0.8,
      C: 1.0,
      D: 1.2,
      E: 1.4,
      F: 1.6,
      G: 2.0
    },
    fornybarStrom: 0.3 // multiplikator (70% reduksjon)
  },
  forbruk: {
    klaer: 8, // kg CO2 per nytt plagg
    elektronikk: 200, // kg CO2 per nytt produkt
    gjenbruk: 0.5 // multiplikator (50% reduksjon)
  }
}

export const defaultData: KlimakalkulatorData = {
  transport: {
    flyTimer: 0,
    bilKm: 12000,
    bilType: 'bensin',
    kollektivTransport: 0
  },
  mat: {
    kjottMaltider: 4,
    fiskMaltider: 2,
    lokalMat: false,
    matsvinn: 20
  },
  bolig: {
    boligType: 'leilighet',
    boligStorrelse: 80,
    oppvarmingType: 'elektrisitet',
    energimerking: 'C',
    fornybarStrom: true
  },
  forbruk: {
    nyeKlaer: 3,
    elektronikk: 1,
    gjenbruk: false
  }
}
