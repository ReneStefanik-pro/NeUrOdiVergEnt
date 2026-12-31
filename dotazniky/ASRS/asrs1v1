// asrs-v1-1.js

// 1. Spoločná škála odpovedí (1 až 5 bodov)
const ASRS_MOZNOSTI = [
  { text: 'Nikdy', body: 1 },
  { text: 'Zriedkavo', body: 2 },
  { text: 'Občas', body: 3 },
  { text: 'Často', body: 4 },
  { text: 'Veľmi často', body: 5 }
];

// 2. ČASŤ A: Základný 6-otázkový skríning (WHO)
const ASRS_CAST_A = [
  {
    id: 'asrs_1',
    cast: 'A',
    oblast: 'Nepozornosť (Časť A - Skríning)',
    prahBodu: 3, // Tmavé pole od "Občas" (3+)
    text: '1. Ako často máte problém dokončiť posledné detaily projektu, keď už máte náročnú časť za sebou?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_2',
    cast: 'A',
    oblast: 'Nepozornosť (Časť A - Skríning)',
    prahBodu: 3,
    text: '2. Ako často máte problém usporiadať si veci pri úlohe, ktorá si vyžaduje dobrú organizáciu?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_3',
    cast: 'A',
    oblast: 'Nepozornosť (Časť A - Skríning)',
    prahBodu: 3,
    text: '3. Ako často máte problém zapamätať si dohodnuté stretnutia alebo povinnosti?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_4',
    cast: 'A',
    oblast: 'Nepozornosť (Časť A - Skríning)',
    prahBodu: 4, // Tmavé pole od "Často" (4+)
    text: '4. Keď máte úlohu vyžadujúcu veľa sústredeného premýšľania, ako často ju odkladáte alebo sa jej vyhýbate?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_5',
    cast: 'A',
    oblast: 'Hyperaktivita a impulzivita (Časť A - Skríning)',
    prahBodu: 4,
    text: '5. Ako často sa vrtíte alebo podupkávate rukami či nohami, keď musíte dlhší čas sedieť?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_6',
    cast: 'A',
    oblast: 'Hyperaktivita a impulzivita (Časť A - Skríning)',
    prahBodu: 4,
    text: '6. Ako často sa cítite prehnane aktívny a nútený niečo robiť, akoby vás poháňal motor?',
    moznosti: ASRS_MOZNOSTI
  }
];

// 3. ČASŤ B: 12 doplňujúcich otázok pre hlbší rozpis po oblastiach
const ASRS_CAST_B = [
  {
    id: 'asrs_7',
    cast: 'B',
    oblast: 'Nepozornosť (Časť B - Doplňujúce)',
    prahBodu: 4,
    text: '7. Ako často robíte chyby z nepozornosti pri nudnej alebo náročnej práci?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_8',
    cast: 'B',
    oblast: 'Nepozornosť (Časť B - Doplňujúce)',
    prahBodu: 4,
    text: '8. Ako často máte problém udržať pozornosť pri nudnej alebo opakovanej činnosti?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_9',
    cast: 'B',
    oblast: 'Nepozornosť (Časť B - Doplňujúce)',
    prahBodu: 3,
    text: '9. Ako často máte problém sústrediť sa na to, čo vám ľudia hovoria, aj keď sa rozprávajú priamo s vami?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_10',
    cast: 'B',
    oblast: 'Nepozornosť (Časť B - Doplňujúce)',
    prahBodu: 4,
    text: '10. Ako často zakladáte veci alebo máte problém nájsť ich doma či v práci?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_11',
    cast: 'B',
    oblast: 'Nepozornosť (Časť B - Doplňujúce)',
    prahBodu: 4,
    text: '11. Ako často vás rozptýli pohyb alebo hluk v okolí?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_12',
    cast: 'B',
    oblast: 'Hyperaktivita a impulzivita (Časť B - Doplňujúce)',
    prahBodu: 3,
    text: '12. Ako často odchádzate zo svojho miesta na poradách alebo v situáciách, kde sa očakáva, že ostanete sedieť?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_13',
    cast: 'B',
    oblast: 'Hyperaktivita a impulzivita (Časť B - Doplňujúce)',
    prahBodu: 4,
    text: '13. Ako často sa cítite nepokojný alebo nesvoj?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_14',
    cast: 'B',
    oblast: 'Hyperaktivita a impulzivita (Časť B - Doplňujúce)',
    prahBodu: 4,
    text: '14. Ako často máte problém uvoľniť sa a oddýchnuť si, keď máte voľný čas?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_15',
    cast: 'B',
    oblast: 'Hyperaktivita a impulzivita (Časť B - Doplňujúce)',
    prahBodu: 4,
    text: '15. Ako často sa pristihnete pri tom, že v spoločnosti príliš veľa rozprávate?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_16',
    cast: 'B',
    oblast: 'Hyperaktivita a impulzivita (Časť B - Doplňujúce)',
    prahBodu: 3,
    text: '16. Ako často dokončujete vety za druhých ľudí skôr, než stihnú dohovoriť?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_17',
    cast: 'B',
    oblast: 'Hyperaktivita a impulzivita (Časť B - Doplňujúce)',
    prahBodu: 4,
    text: '17. Ako často máte problém počkať, kým na vás príde rad v situáciách, ktoré to vyžadujú?',
    moznosti: ASRS_MOZNOSTI
  },
  {
    id: 'asrs_18',
    cast: 'B',
    oblast: 'Hyperaktivita a impulzivita (Časť B - Doplňujúce)',
    prahBodu: 3,
    text: '18. Ako často vyrušujete alebo skáčete druhým ľuďom do činnosti, keď sú zaneprázdnení?',
    moznosti: ASRS_MOZNOSTI
  }
];

// 4. Hlavný export pre databázu portálu
export const DOTAZNIK_ASRS = {
  id: 'asrs-v1-1',
  nazov: 'ASRS v1.1 – Skríning prejavov ADHD v dospelosti',
  naCoSluzi: 'Oficiálny 18-otázkový skríningový dotazník Svetovej zdravotníckej organizácie (WHO) zameraný na prejavy nepozornosti, hyperaktivity a impulzivity u dospelých za posledných 6 mesiacov.',
  minBodov: 18,
  maxBodov: 90,
  oblasti: [
    'Nepozornosť (Časť A - Skríning)',
    'Hyperaktivita a impulzivita (Časť A - Skríning)',
    'Nepozornosť (Časť B - Doplňujúce)',
    'Hyperaktivita a impulzivita (Časť B - Doplňujúce)'
  ],
  otazky: [...ASRS_CAST_A, ...ASRS_CAST_B]
};
