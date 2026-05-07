# Where It's @

En React-baserad frontend-applikation för biljettjänsten **Where it's @**. Appen låter användare upptäcka lokala musikevent, lägga biljetter i en varukorg, genomföra beställningar och visa sina köpta biljetter.

## Kom igång

```bash
npm install
npm run dev
```

Applikationen körs på `http://localhost:5173`.

## Tekniker och koncept

### Obligatoriska tekniker (React)

| Teknik | Implementering |
|--------|---------------|
| **Pages & Components** | Fyra sidor (`EventsPage`, `EventDetailPage`, `CartPage`, `TicketsPage`) och återanvändbara komponenter (`Header`, `EventCard`, `CartItem`, etc.) |
| **useState & useEffect** | Används i `SearchBar` (sökstate), `EventDetailPage` (antal biljetter), `EventsPage` (sököppen) |
| **Props** | Alla komponenter tar emot data via props, ex. `EventCard` tar `event` och `index` |
| **API-hantering** | Axios hämtar event-data från `https://santosnr6.github.io/Data/events.json` |
| **Routing** | React Router DOM hanterar navigation mellan `/`, `/event/:id`, `/cart`, `/tickets` |
| **Global state (Zustand)** | `cartStore` (varukorg) och `ticketStore` (köpta biljetter) med `persist`-middleware för localStorage |

## Externa bibliotek

### 1. TanStack React Query (@tanstack/react-query) — **Tungt bibliotek**

**Hur det fungerar:** React Query är ett bibliotek för server state-hantering. Det hanterar caching, refetching, background updates och loading/error-states automatiskt. Man definierar "queries" med unika nycklar och fetch-funktioner.

**Hur jag använt det:** Jag använder `useQuery` i `EventsPage` och `EventDetailPage` för att hämta event-data. React Query cachar datat i 5 minuter (`staleTime`), vilket innebär att om användaren navigerar tillbaka till event-listan behöver datat inte hämtas på nytt. Det ger också inbyggda `isLoading` och `isError`-states.

**Varför det passar:** I en biljettapp är event-datan relativt statisk men ska hämtas från ett API. React Query eliminerar behovet av manuella `useEffect` + `useState` för API-anrop och ger en robust hantering av nätverksfel och caching. Det gör appen snabbare och mer pålitlig.

---

### 2. Framer Motion — **Tungt bibliotek**

**Hur det fungerar:** Framer Motion är ett animationsbibliotek för React som använder deklarativa komponenter (`motion.div`, `motion.article`, etc.) för att skapa animationer. Det stöder in/ut-animationer (`AnimatePresence`), gest-stöd (hover, tap), och layout-animationer.

**Hur jag använt det:** Jag använder det på flera ställen:
- **Page transitions:** Sidorna animerar in med slide/fade-effekter via `AnimatePresence` i `App.jsx`
- **Event cards:** Kort animerar in med staggereffekt (`delay: index * 0.08`) och har hover/tap-effekter
- **Header:** Animerar in från toppen
- **Search bar:** Öppnar/stänger med height/opacity-animation
- **Cart badge:** Skalar vid ändring av antal
- **Buttons:** Hover/tap-skaleffekter på alla primära knappar
- **Ticket cards:** 3D-rotate-effekt vid in-animation

**Varför det passar:** En biljettapp ska kännas levande och responsiv. Framer Motion ger en premium känsla utan komplex CSS. Användaren får tydlig visuell feedback när de navigerar, lägger till i varukorgen eller ser sina biljetter. Det förbättrar UX avsevärt.

---

### 3. React Hot Toast — **Lätt bibliotek**

**Hur det fungerar:** React Hot Toast är ett toast-notifikationsbibliotek. Man anropar `toast.success()`, `toast.error()` etc. var som helst i appen och det visas en temporär notis som automatiskt försvinner.

**Hur jag använt det:** Jag visar toast-notiser när:
- Användaren lägger till biljetter i varukorgen (`toast.success` med 🎟️-ikon)
- Beställningen är slutförd (`toast.success` med 🎉-ikon och 3 sekunders varaktighet)

**Varför det passar:** I en e-handelsapp är det viktigt att ge användaren direkt feedback på sina handlingar. Istället för att användaren undrar "kom biljetten i varukorgen?" får de en tydlig bekräftelse. Biblioteket är lättviktigt och kräver minimal konfiguration.

---

### 4. Phosphor Icons (@phosphor-icons/react) — **Lätt bibliotek**

**Hur det fungerar:** Phosphor Icons är ett ikonbibliotek med över 7000 ikoner. Varje ikon är en React-komponent som tar props för `size`, `weight` (thin, light, regular, bold, fill, duotone), och `color`.

**Hur jag använt det:** Jag använder ikoner konsekvent i hela appen:
- `MagnifyingGlass` (sök)
- `ShoppingCart` (varukorg)
- `House`, `Ticket` (bottom navigation)
- `CalendarBlank`, `Clock`, `MapPin` (event-meta)
- `Minus`, `Plus` (kvantitetskontroller)
- `Trash` (ta bort från varukorg)
- `ArrowLeft` (tillbaka-knapp)
- `Armchair` (sektion/plats på biljett)
- `CurrencyDollar` (pris)
- `X` (rensa sökning)

**Varför det passar:** Tillgänglighet och enhetlig design är viktigt. Phosphor Icons har ett modernt, rent utseende som passar appens dark theme. Vikt-systemet (`weight`) låter mig använda samma ikon med olika visuell tyngd beroende på kontext. Alla ikoner har inbyggd aria-support.

---

## Projektstruktur

```
src/
├── main.jsx              # Entry point med QueryClientProvider, BrowserRouter, Toaster
├── App.jsx               # Routing med AnimatePresence
├── index.css             # Global styling, CSS-variabler, responsiv design
├── api/
│   └── eventsApi.js      # Axios-anrop till events.json
├── components/
│   ├── Header.jsx        # Logo, sök-knapp, varukorgsikon med badge
│   ├── SearchBar.jsx     # Expandable sökfält med filter-funktion
│   ├── EventCard.jsx     # Event-kort med bild, meta, pris
│   ├── EventList.jsx     # Lista av EventCard med animationer
│   ├── CartItem.jsx      # Varukorgsrad med kvantitetskontroll
│   ├── TicketCard.jsx    # Visuell biljett med sektion, plats, ID
│   └── BottomNav.jsx     # Fast navigering (Event / Biljetter)
├── pages/
│   ├── EventsPage.jsx    # Hämtar event, filter, visar EventList
│   ├── EventDetailPage.jsx # Event-info, kvantitetsväljare, lägg i varukorg
│   ├── CartPage.jsx      # Visar varukorg, slutför beställning
│   └── TicketsPage.jsx   # Visar alla köpta biljetter
├── store/
│   ├── cartStore.js      # Zustand: varukorg med add/remove/update/clear
│   └── ticketStore.js    # Zustand: köpta biljetter
└── utils/
    └── generateTicket.js # Genererar biljett-ID, sektion, sekvensiella platser
```

## Biljettgenerering

När en beställning görs genereras biljetter med följande logik:

- **Biljett-ID:** 5 tecken, endast STORA BOKSTÄVER (A-Z) och siffror (0-9). Exempel: `X7K2M`
- **Sektion:** En slumpmässig bokstav A-Z. Samma sektion för ALLA biljetter i samma event vid samma beställning.
- **Sittplats:** Sekventiella nummer från en slumpmässig startplats (1-96). Exempel: plats 12, 13, 14 för 3 biljetter.

Detta säkerställer att biljetter inom samma event och beställning sitter bredvid varandra.

## Tillgänglighet (WCAG)

- **Kontrast:** All text uppfyller AA-krav för kontrast mot mörk bakgrund
- **Fokus:** Tydliga `:focus-visible`-stilar på alla interaktiva element
- **ARIA:** `aria-label`, `aria-live`, `role="alert"`, `role="status"`, `role="list"` används
- **Semantisk HTML:** `<header>`, `<main>`, `<nav>`, `<section>`, `<article>` används
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` respekterar användarens inställning
- **High contrast:** `@media (prefers-contrast: high)` justerar färger

## Responsiv design

Appen är optimerad för skärmstorlekar mellan **375px - 500px** (mobil-first). Layouten anpassas med:
- Flexbox och CSS Grid
- Relativa enheter (rem, %)
- Media queries för större skärmar
- Max-width: 500px med auto-margin för att centrera innehållet

## API

```
GET https://santosnr6.github.io/Data/events.json
```

Returnerar en lista med event som innehåller `id`, `name`, `price`, `where`, `when` (date, from, to).

---

Byggd med ❤️ och React.
