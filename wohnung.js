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
      quelle: ["docs/skizze-alia.jpg", "docs/foto-alia-1.jpg", "docs/foto-alia-2.jpg", "docs/foto-alia-3.jpg", "docs/foto-alia-fenster.jpg"],
      hoehe: null,
      ursprung: [500, 0], // Lage noch unbekannt → vorläufig 1,15 m östlich vom Wohnzimmer, bis der Flur da ist
      ecken: [
        [0, 0],     // A  oben links (Fensterwand)
        [345, 0],   // B  oben rechts (Raumbreite nachgemessen 345)
        [345, 262], // C  unten rechts
        [0, 262],   // D  unten links (2,62 bestätigt)
      ],
      // Wand 0 A→B 345 Fensterwand · 1 B→C 262 · 2 C→D 345 Türwand · 3 D→A 262
      // Fensterwand: 125 | Pfeiler 43 | 177. Rechts ergaben die Teilmaße 26 | 123 | 32 = 181 → Rest neben Fenster 28.
      oeffnungen: [
        // Fotos: beide Fenster sitzen hoch (Souterrain), Höhe/Brüstung geschätzt.
        { typ: "fenster", name: "Fenster klein", wand: 0, abstand: 6, breite: 78, hoehe: 55, bruestung: 150, geschaetzt: true },
        { typ: "fenster", name: "Fenster", wand: 0, abstand: 194, breite: 123, hoehe: 60, bruestung: 150, geschaetzt: true },
        // Gemessen 116 | 97 | 130 = 343, Wand 345 → rechter Rest 118.
        { typ: "tuer", name: "Tür", wand: 2, abstand: 118, breite: 97, hoehe: null,
          oeffnet: "innen", anschlag: "ende" }, // Anschlag links (vom Flur aus)
      ],
      objekte: [
        // Gemessen: 50 lang, 18 aus der Wand, 1 m hoch. Lage unter dem kleinen Fenster und Abstand zum Boden geschätzt.
        { typ: "heizung", name: "Heizung 50×100", wand: 0, abstand: 20, breite: 50, hoehe: 100, tiefe: 18, ueberBoden: 10 },
        // Pfeiler: massiv, raumhoch, Wandfarbe (Foto)
        { typ: "pfeiler", name: "Pfeiler", wand: 0, abstand: 125, breite: 43, tiefe: 10 },
      ],
    },
    {
      id: "amir",
      name: "Amir",
      quelle: ["docs/skizze-amir.jpg", "docs/foto-amir-1.jpg"],
      hoehe: null,
      bodenfarbe: "#dcd9d2", // Fliesen (Foto)
      ursprung: [960, 0], // Lage noch unbekannt → vorläufig rechts neben Alia, bis der Flur da ist
      ecken: [
        [0, 0],     // A  oben links (Fensterwand)
        [272, 0],   // B  oben rechts
        [272, 272], // C  unten rechts
        [0, 272],   // D  unten links
      ],
      // Wand 0 A→B Fensterwand · 1 B→C 272 · 2 C→D 272 Türwand · 3 D→A links
      // Fensterwand: 36 Vorsprung | 58 | 100 Fenster | 82 = 276, Türwand aber 272 → Fenster ab rechter Ecke gesetzt (82), links davon 54.
      geschaetzteWaende: [0, 3],
      oeffnungen: [
        { typ: "fenster", name: "Fenster", wand: 0, abstand: 90, breite: 100, hoehe: 125, bruestung: 95, geschaetzt: true },
        // 44 von links, 97 breit; Anschlag rechts (Blatt steht in der Skizze rechts), öffnet nach innen
        { typ: "tuer", name: "Tür", wand: 2, abstand: 131, breite: 97, hoehe: null, oeffnet: "innen", anschlag: "anfang" },
      ],
      objekte: [
        { typ: "pfeiler", name: "Vorsprung", wand: 0, abstand: 0, breite: 36, tiefe: 16 },
        { typ: "heizung", name: "Heizung", wand: 0, abstand: 96, breite: 88, hoehe: 60, tiefe: 10, ueberBoden: 12, annahme: true },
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
    "Alia: rechts vom Pfeiler bis zur Ecke messen (rechnerisch 177, Teilmaße ergaben 181)",
    "Alia: beide Fenster – Höhe + Brüstung",
    "Amir: Raumhöhe",
    "Amir: Fensterwand 36 + 58 + 100 + 82 = 276, Türwand 272 → Breite oben nachmessen",
    "Amir: linke Wand (angenommen 272 wie rechts)",
    "Amir: Fenster – Höhe + Brüstung; Heizung – Breite, Höhe",
    "Lage von Alia und Amir zum Wohnzimmer → kommt mit dem Flur",
  ],
};
