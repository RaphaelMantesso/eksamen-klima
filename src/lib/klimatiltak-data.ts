export interface Klimatiltak {
  id: string
  title: string
  description: string
  image: string
  category: 'transport' | 'mat' | 'energi' | 'forbruk'
  impact: 'høy' | 'middels' | 'lav'
  difficulty: 'lett' | 'middels' | 'vanskelig'
}

export const klimatiltakData: Klimatiltak[] = [
  {
    id: 'spis-mer-planter',
    title: 'Spis mer plantebasert mat',
    description: 'Reduser kjøttforbruket og spis mer grønnsaker, belgfrukter og korn. Kjøttproduksjon står for en stor del av verdens klimagassutslipp.',
    image: '/images/plant-based-food.jpg',
    category: 'mat',
    impact: 'høy',
    difficulty: 'middels'
  },
  {
    id: 'reis-gronnere',
    title: 'Reis grønnere',
    description: 'Velg kollektivtransport, sykkel eller gå til fots i stedet for bil. Hvis du må kjøre, vurder elbil eller deling av transport.',
    image: '/images/green-transport.jpg',
    category: 'transport',
    impact: 'høy',
    difficulty: 'middels'
  },
  {
    id: 'reduser-flyreiser',
    title: 'Reduser flyreiser',
    description: 'Fly mindre og velg tog eller andre transportmidler for kortere reiser. Når du flyr, kompenser for utslippene.',
    image: '/images/reduce-flights.jpg',
    category: 'transport',
    impact: 'høy',
    difficulty: 'vanskelig'
  },
  {
    id: 'energieffektiv-bolig',
    title: 'Gjør boligen energieffektiv',
    description: 'Isoler bedre, skift til LED-pærer, og juster temperaturen. Små endringer kan spare mye energi.',
    image: '/images/energy-efficient-home.jpg',
    category: 'energi',
    impact: 'middels',
    difficulty: 'middels'
  },
  {
    id: 'kjop-mindre-nytt',
    title: 'Kjøp mindre nytt',
    description: 'Kjøp brukt, reparer ting som går i stykker, og tenk deg om før du kjøper noe nytt. Reduser unødvendig forbruk.',
    image: '/images/buy-less.jpg',
    category: 'forbruk',
    impact: 'middels',
    difficulty: 'lett'
  },
  {
    id: 'fornybar-energi',
    title: 'Velg fornybar energi',
    description: 'Bytt til en strømleverandør som tilbyr 100% fornybar energi, eller installer solceller hvis mulig.',
    image: '/images/renewable-energy.jpg',
    category: 'energi',
    impact: 'høy',
    difficulty: 'lett'
  },
  {
    id: 'reduser-matsvinn',
    title: 'Reduser matsvinn',
    description: 'Planlegg måltider, bruk opp rester, og komposer matavfall. Matsvinn står for en betydelig del av klimautslippene.',
    image: '/images/reduce-food-waste.jpg',
    category: 'mat',
    impact: 'middels',
    difficulty: 'lett'
  },
  {
    id: 'velg-lokale-produkter',
    title: 'Velg lokale og sesongbaserte produkter',
    description: 'Kjøp mat som er produsert lokalt og i sesong. Dette reduserer transportutslipp og støtter lokale produsenter.',
    image: '/images/local-products.jpg',
    category: 'mat',
    impact: 'lav',
    difficulty: 'lett'
  },
  {
    id: 'mindre-plastforbruk',
    title: 'Reduser plastforbruk',
    description: 'Bruk gjenbrukbare poser, flasker og beholdere. Unngå engangsplast og velg produkter med mindre emballasje.',
    image: '/images/reduce-plastic.jpg',
    category: 'forbruk',
    impact: 'lav',
    difficulty: 'lett'
  },
  {
    id: 'vannbesparende-tiltak',
    title: 'Spar på vannet',
    description: 'Ta kortere dusjer, fiks lekkasjer, og bruk vannbesparende dusj og toalett. Varmtvann krever mye energi.',
    image: '/images/save-water.jpg',
    category: 'energi',
    impact: 'lav',
    difficulty: 'lett'
  }
]
