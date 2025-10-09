import { KlimakalkulatorData, CO2Beregning, utslippsFaktorer } from './klimakalkulator-data'

export function beregnCO2Utslipp(data: KlimakalkulatorData): CO2Beregning {
  const transport = beregnTransport(data.transport)
  const mat = beregnMat(data.mat)
  const bolig = beregnBolig(data.bolig)
  const forbruk = beregnForbruk(data.forbruk)
  
  return {
    transport,
    mat,
    bolig,
    forbruk,
    total: transport + mat + bolig + forbruk
  }
}

function beregnTransport(transport: KlimakalkulatorData['transport']): number {
  let utslipp = 0
  
  // Fly
  utslipp += transport.flyTimer * utslippsFaktorer.transport.fly
  
  // Bil
  const bilFaktor = utslippsFaktorer.transport.bil[transport.bilType]
  utslipp += transport.bilKm * bilFaktor
  
  // Kollektivtransport (besparelse)
  utslipp += transport.kollektivTransport * utslippsFaktorer.transport.kollektiv * 52 // per år
  
  return Math.max(0, utslipp) // ikke negativt
}

function beregnMat(mat: KlimakalkulatorData['mat']): number {
  let utslipp = 0
  
  // Kjøtt
  utslipp += mat.kjottMaltider * utslippsFaktorer.mat.kjott * 52 // per år
  
  // Fisk
  utslipp += mat.fiskMaltider * utslippsFaktorer.mat.fisk * 52 // per år
  
  // Lokal mat reduksjon
  if (mat.lokalMat) {
    utslipp *= utslippsFaktorer.mat.lokalMat
  }
  
  // Matsvinn
  utslipp += mat.matsvinn * utslippsFaktorer.mat.matsvinn * 52 // per år
  
  return utslipp
}

function beregnBolig(bolig: KlimakalkulatorData['bolig']): number {
  let utslipp = 0
  
  // Grunnforbruk basert på boligtype
  utslipp += utslippsFaktorer.bolig.grunnforbruk[bolig.boligType]
  
  // Tillegg per kvadratmeter
  utslipp += bolig.boligStorrelse * utslippsFaktorer.bolig.perKvadratmeter
  
  // Oppvarmingstype
  utslipp *= utslippsFaktorer.bolig.oppvarming[bolig.oppvarmingType]
  
  // Energimerking
  utslipp *= utslippsFaktorer.bolig.energimerking[bolig.energimerking]
  
  // Fornybar strøm
  if (bolig.fornybarStrom) {
    utslipp *= utslippsFaktorer.bolig.fornybarStrom
  }
  
  return utslipp
}

function beregnForbruk(forbruk: KlimakalkulatorData['forbruk']): number {
  let utslipp = 0
  
  // Nye klær
  utslipp += forbruk.nyeKlaer * utslippsFaktorer.forbruk.klaer * 12 // per år
  
  // Elektronikk
  utslipp += forbruk.elektronikk * utslippsFaktorer.forbruk.elektronikk
  
  // Gjenbruk reduksjon
  if (forbruk.gjenbruk) {
    utslipp *= utslippsFaktorer.forbruk.gjenbruk
  }
  
  return utslipp
}

export function beregnProsentAvGjennomsnitt(utslipp: number, gjennomsnitt: number): number {
  return Math.round((utslipp / gjennomsnitt) * 100)
}

export function getKategoriTekst(prosent: number): { tekst: string; farge: string } {
  if (prosent <= 70) {
    return { tekst: 'Meget bra!', farge: 'text-green-700' }
  } else if (prosent <= 100) {
    return { tekst: 'Under gjennomsnittet', farge: 'text-green-700' }
  } else if (prosent <= 130) {
    return { tekst: 'Rundt gjennomsnittet', farge: 'text-yellow-700' }
  } else if (prosent <= 170) {
    return { tekst: 'Over gjennomsnittet', farge: 'text-orange-700' }
  } else {
    return { tekst: 'Betydelig over gjennomsnittet', farge: 'text-red-700' }
  }
}
