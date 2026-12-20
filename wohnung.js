// Maße der neuen Wohnung. Einheit: cm.
// Grundriss-Koordinaten: x nach rechts (Osten), y nach unten (Süden).
// Norden = Fensterwand des Wohnzimmers (oben in der Draufsicht).
// Wand i läuft von ecken[i] nach ecken[i+1]; "abstand" zählt ab Wandanfang.
// null = noch nicht gemessen -> Viewer nimmt Standardwert und markiert ihn orange.

window.WOHNUNG = {
  stand: "2026-12-20",
  wandstaerke: 12, // Annahme, bis gemessen

  standard: {
    raumhoehe: 250,
    fensterhoehe: 135,
    bruestung: 90,
    tuerhoehe: 201,
  },

  raeume: [
    {
      id: "wohnzimmer",
      name: "Wohnzimmer",
      quelle: ["docs/skizze-wohnzimmer.jpg", "docs/foto-wohnzimmer-1.jpg", "docs/foto-wohnzimmer-2.jpg"],
      hoehe: null,
      ursprung: [0, 0],
      ecken: [
        [0, 0],     // A  NW, Ecke Fensterwand / Westwand
        [385, 0],   // B  NO
        [385, 396], // C  SO
        [260, 396], // D  Vorsprung unten
        [260, 294], // E  Innenecke
        [0, 294],   // F  SW
      ],
      // Wand 0 A→B 385 Fensterwand · 1 B→C 396 · 2 C→D 125 Türwand
      // 3 D→E 102 Versprung · 4 E→F 260 · 5 F→A 294
      oeffnungen: [
        // Skizze: 1,25 Wand | 1,25 Fenster | Rest Wand. Fotos bestätigen: ein Fenster, Griff rechts, Rollladen.
        { typ: "fenster", name: "Fenster", wand: 0, abstand: 125, breite: 125, hoehe: null, bruestung: null,
          oeffnet: "innen", anschlag: "anfang" },
        // Gemessen: 18 | 97 Tür | 12. Summe 127, Rest der Wand nur 125 → Rand an der Ecke auf 10 gekürzt.
        { typ: "tuer", name: "Tür", wand: 2, abstand: 10, breite: 97, hoehe: null,
          oeffnet: "innen", anschlag: "anfang" },
      ],
      objekte: [
        { typ: "heizung", name: "Heizung", wand: 0, abstand: 135, breite: 105, hoehe: 60, tiefe: 10, ueberBoden: 12, annahme: true },
      ],
    },
    {
      id: "alia",
      name: "Alia",
      quelle: ["docs/skizze-alia.jpg", "docs/foto-alia-1.jpg", "docs/foto-alia-2.jpg", "docs/foto-alia-3.jpg"],
      hoehe: null,
      ursprung: [500, 0], // Lage noch unbekannt → vorläufig 1,15 m östlich vom Wohnzimmer, bis der Flur da ist
      ecken: [
        [0, 0],     // A  oben links (Fensterwand)
        [123, 0],   // B  Pfeiler-Anfang
        [123, 15],  // C  Pfeiler springt vor (Tiefe 15 = Annahme)
        [166, 15],  // D  Pfeiler 43 breit
        [166, 0],   // E
        [347, 0],   // F  oben rechts
        [347, 262], // G  unten rechts
        [0, 262],   // H  unten links (Höhe links = Annahme wie rechts)
      ],
      // Wand 0 A→B 123 · 1 B→C Pfeiler · 2 C→D 43 · 3 D→E Pfeiler · 4 E→F 181 (26 | 123 | 32)
      // 5 F→G 262 · 6 G→H Türwand (gemessen 116 | 97 | 130 = 343, oben 347) · 7 H→A
      geschaetzteWaende: [1, 3, 6, 7],
      oeffnungen: [
        // Skizze: 6 | 78 Fenster | 42 = 126, Gesamtmaß aber 1,23 → Fenster ab 6, Rest 39.
        // Fotos: beide Fenster sitzen hoch (Souterrain), Höhe/Brüstung geschätzt.
        { typ: "fenster", name: "Fenster klein", wand: 0, abstand: 6, breite: 78, hoehe: 55, bruestung: 150, geschaetzt: true },
        { typ: "fenster", name: "Fenster", wand: 4, abstand: 26, breite: 123, hoehe: 60, bruestung: 150, geschaetzt: true },
        { typ: "tuer", name: "Tür", wand: 6, abstand: 120, breite: 97, hoehe: null,
          oeffnet: "innen", anschlag: "ende" }, // Anschlag links (vom Flur aus)
      ],
      objekte: [
        { typ: "heizung", name: "Heizung", wand: 0, abstand: 20, breite: 50, hoehe: 75, tiefe: 10, ueberBoden: 12, annahme: true },
      ],
    },
  ],

  moebel: [], // Grundausstattung: [name, breite, tiefe, höhe, x, y, drehung°, farbe]

  offen: [
    "Wohnzimmer: Raumhöhe",
    "Wohnzimmer: Fensterhöhe + Brüstung (Boden bis Fensterunterkante)",
    "Wohnzimmer: Heizung – Breite, Höhe, Abstand zur linken Ecke",
    "Wohnzimmer: Türhöhe",
    "Wohnzimmer: 2,60 + 1,27 = 3,87, Fensterwand aber 3,85 → eine Seite nachmessen",
    "Wandstärke (in der Türlaibung messen)",
    "Alia: Raumhöhe",
    "Alia: Pfeiler – wie weit springt er vor? (angenommen 15 cm)",
    "Alia: Fensterwand oben 123 + 43 + 181 = 347, Türwand unten 130 + 97 + 116 = 343 → eine Seite nachmessen",
    "Alia: links 6 + 78 + 42 = 126, Gesamtmaß aber 1,23",
    "Alia: linke Wand (angenommen 2,62 wie rechts)",
    "Alia: beide Fenster – Höhe + Brüstung",
    "Alia: Heizung – Breite, Höhe",
    "Lage von Alia zum Wohnzimmer → kommt mit dem Flur",
  ],
};
