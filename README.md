# Eksamen Høst 2025 - Javascript rammeverk
## Klimakampen

Dette er en Next.js applikasjon som fokuserer på klima og CO2-utslipp fra privatpersoner.

### Tekniske krav oppfylt:
- ✅ React og Next.js
- ✅ TypeScript
- ✅ Tailwind CSS for styling
- ✅ Responsivt design (mobil, nettbrett, desktop)
- ✅ Persistent data lagring med localStorage
- ✅ Dynamisk routing

### Installasjon og kjøring:

```bash
# Installer avhengigheter
npm install

# Start utviklingsserver
npm run dev

# Bygg for produksjon
npm run build

# Start produksjonsserver
npm start
```

Applikasjonen vil være tilgjengelig på http://localhost:3000

### Struktur:

#### 1. Klimatiltak (/)
- 10 klimatiltak presentert i rutemønster
- Gjenbrukbar komponent (KlimatiltakCard)
- Dynamisk routing til detaljsider (/klimatiltak/[id])
- Responsivt grid layout

#### 2. Klima-verstinger (/klima-verstinger)
- Top 20 land med høyest CO2-utslipp per person
- Veksling mellom tabell og grafisk visning
- Samme datasett brukt i begge komponenter

#### 3. Klimakalkulator (/klimakalkulator)
- 4 kategorier: Transport, Mat, Bolig, Forbruk
- Persistent lagring av brukerdata
- Real-time CO2 beregninger
- Sammenligning med norsk gjennomsnitt
- Detaljert resultatside

### Tekniske detaljer:
- **Framework:** Next.js 14 med App Router
- **Styling:** Tailwind CSS
- **State management:** React hooks + localStorage
- **Routing:** Next.js dynamisk routing
- **TypeScript:** Fullt typet kodebase
- **Responsivt:** Mobile-first design

### Mappestruktur:
```
src/
├── app/                    # Next.js App Router
│   ├── klimatiltak/       # Klimatiltak sider
│   ├── klima-verstinger/  # CO2 statistikk
│   └── klimakalkulator/   # Klimakalkulator
├── components/            # Gjenbrukbare komponenter
├── lib/                   # Data og utility funksjoner
└── types/                 # TypeScript type definisjoner
```

### Data kilder:
- CO2 faktorer basert på norske/europeiske gjennomsnitt
- Klimatiltak inspirert av anerkjente miljøorganisasjoner
- Landstatistikk fra internasjonale klimarapporter
