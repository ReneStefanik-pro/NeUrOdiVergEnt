// ASRS v1.1 – registruje dotazník do databázy portálu (uložiť ako dotazniky/ASRS/asrs1v1.js)
window.QUIZ_DATABASE = window.QUIZ_DATABASE || [];

window.QUIZ_DATABASE.push({
    id: "asrs-v1-1",
    group: "01. ADHD",
    shortTitle: "ASRS v1.1",
    title: "ASRS v1.1 – Skríning prejavov ADHD v dospelosti",
    description: "18-otázkový skríningový dotazník WHO zameraný na nepozornosť, hyperaktivitu a impulzivitu u dospelých za posledných 6 mesiacov.",
    scaleLabels: ["Nikdy", "Zriedkavo", "Občas", "Často", "Veľmi často"],

    // Typ vyhodnotenia: ráta sa počet odpovedí nad prahom
    evaluationType: "threshold",
    // Prah pre otázky 1 až 18 v poradí (3 = od "Občas", 4 = od "Často")
    thresholds: [3, 3, 3, 4, 4, 4, 4, 4, 3, 4, 4, 3, 4, 4, 4, 3, 4, 3],
    // O výsledku rozhoduje prvých 6 otázok (časť A), pozitívny od 4
    screening: { itemCount: 6, positiveFrom: 4 },

    categories: [
        {
            name: "Nepozornosť (Časť A - Skríning)",
            questions: [
                "Ako často máte problém dokončiť posledné detaily projektu, keď už máte náročnú časť za sebou?",
                "Ako často máte problém usporiadať si veci pri úlohe, ktorá si vyžaduje dobrú organizáciu?",
                "Ako často máte problém zapamätať si dohodnuté stretnutia alebo povinnosti?",
                "Keď máte úlohu vyžadujúcu veľa sústredeného premýšľania, ako často ju odkladáte alebo sa jej vyhýbate?"
            ]
        },
        {
            name: "Hyperaktivita a impulzivita (Časť A - Skríning)",
            questions: [
                "Ako často sa vrtíte alebo podupkávate rukami či nohami, keď musíte dlhší čas sedieť?",
                "Ako často sa cítite prehnane aktívny a nútený niečo robiť, akoby vás poháňal motor?"
            ]
        },
        {
            name: "Nepozornosť (Časť B - Doplňujúce)",
            questions: [
                "Ako často robíte chyby z nepozornosti pri nudnej alebo náročnej práci?",
                "Ako často máte problém udržať pozornosť pri nudnej alebo opakovanej činnosti?",
                "Ako často máte problém sústrediť sa na to, čo vám ľudia hovoria, aj keď sa rozprávajú priamo s vami?",
                "Ako často zakladáte veci alebo máte problém nájsť ich doma či v práci?",
                "Ako často vás rozptýli pohyb alebo hluk v okolí?"
            ]
        },
        {
            name: "Hyperaktivita a impulzivita (Časť B - Doplňujúce)",
            questions: [
                "Ako často odchádzate zo svojho miesta na poradách alebo v situáciách, kde sa očakáva, že ostanete sedieť?",
                "Ako často sa cítite nepokojný alebo nesvoj?",
                "Ako často máte problém uvoľniť sa a oddýchnuť si, keď máte voľný čas?",
                "Ako často sa pristihnete pri tom, že v spoločnosti príliš veľa rozprávate?",
                "Ako často dokončujete vety za druhých ľudí skôr, než stihnú dohovoriť?",
                "Ako často máte problém počkať, kým na vás príde rad v situáciách, ktoré to vyžadujú?",
                "Ako často vyrušujete alebo skáčete druhým ľuďom do činnosti, keď sú zaneprázdnení?"
            ]
        }
    ]
});
