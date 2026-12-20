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
      // Lage aus der Flur-Skizze: Tür zeigt nach Westen zum Flur → 90° gedreht, Fenster nach Osten
      drehung: 90,
      ursprung: [868, -248],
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
      ursprung: [200, -274], // nördlich vom Flur, Tür (Anschlag links) auf die Flur-Tür bei 330 cm gelegt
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
      // östlich vom unteren Flurgang, Tür nach Westen → 90° gedreht, Fenster nach Osten
      drehung: 90,
      ursprung: [757, 149], // Wand an Wand mit dem Wohnzimmer (Belkis)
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
        // 44 von der Ecke zum Wohnzimmer, 97 breit, öffnet nach innen, Flügel zur Gang-Rückwand (Fotos).
        // Gegenprobe Flur: Tür beginnt 45 und endet 142 unter dem Durchgang (gemessen 142) ✓
        { typ: "tuer", name: "Tür", wand: 2, abstand: 131, breite: 97, hoehe: null, oeffnet: "innen", anschlag: "anfang" },
      ],
      objekte: [
        { typ: "pfeiler", name: "Vorsprung", wand: 0, abstand: 0, breite: 36, tiefe: 16 },
        { typ: "heizung", name: "Heizung", wand: 0, abstand: 96, breite: 88, hoehe: 60, tiefe: 10, ueberBoden: 12, annahme: true },
      ],
    },
    {
      id: "wc",
      name: "WC",
      hoehe: null,
      // Ecke oben links: zwischen Flur-Ende und Alia, so tief wie Alia (Belkis, Screenshot mit Kreis)
      ursprung: [0, -274],
      ecken: [
        [0, 0],     // A  oben links (Außenwand, Flucht Alia-Fenster)
        [188, 0],   // B  oben rechts (Wand zu Alia)
        [188, 262], // C  unten rechts
        [0, 262],   // D  unten links (Flurseite)
      ],
      // Wand 0 Außenwand mit Fenster · 1 Wand zu Alia · 2 Flurseite mit Tür · 3 Außenwand links
      geschaetzteWaende: [0, 2],
      oeffnungen: [
        // Fenster an der Stirnwand, direkt gegenüber der Tür (Belkis). Größe geschätzt, hoch wie bei Alia
        { typ: "fenster", name: "Fenster", wand: 0, abstand: 64, breite: 60, hoehe: 60, bruestung: 150, geschaetzt: true },
        // Tür vom Flur (Skizze: ganz links, öffnet ins WC, Anschlag rechts)
        { typ: "tuer", name: "Tür", wand: 2, abstand: 103, breite: 80, hoehe: null, oeffnet: "innen", anschlag: "anfang", geschaetzt: true },
      ],
      objekte: [],
    },
    {
      id: "flur",
      name: "Flur",
      namePos: [230, 68], // Beschriftung in den langen Flurteil
      quelle: ["docs/skizze-flur.jpg", "docs/foto-flur-1.jpg", "docs/foto-flur-2.jpg"],
      hoehe: null,
      ursprung: [0, 0],
      // ALLES GESCHÄTZT aus der Skizze, Maßstab über die 97-cm-Türen (≈ 1,5 px/cm). Nachmessen siehe "offen".
      ecken: [
        [0, 0],     // 0  Ecke oben links (beim WC)
        [460, 0],   // 1  oben rechts
        [460, 136], // 2  Ende rechte Wand, kurz nach der Wohnzimmertür
        [450, 136], // 3  Durchgang: rechter Mauervorsprung
        [450, 148], // 4  Durchgang liegt in der Flucht der Wand Wohnzimmer/Amir
        [473, 148], // 5  Gang rechts (Amir-Tür 45…142 unter dem Durchgang)
        [473, 293], // 6  Gang unten rechts (Gang 145 lang, gemessen)
        [338, 293], // 7  Gang unten links (Gang 135 breit, gemessen)
        [338, 148], // 8  linke Gangwand
        [361, 148], // 9  Durchgang: linker Mauervorsprung, gleich breit wie rechts (Belkis)
        [361, 136], // 10
        [160, 136], // 11 Flurwand bis zur Küchen-Einbuchtung
        [160, 280], // 12
        [0, 280],   // 13 Rückwand Küche
      ],
      // Wand 12 = Rückwand der Küchenzeile (160, gemessen). Übrige Wände aus der Skizze geschätzt.
      geschaetzteWaende: [0, 1, 2, 3, 4, 8, 9, 10, 11, 13],
      oeffnungen: [
        { typ: "durchgang", name: "WC", wand: 0, abstand: 5, breite: 80 },
        { typ: "durchgang", name: "Alia", wand: 0, abstand: 330, breite: 97 },
        { typ: "durchgang", name: "Wohnzimmer", wand: 1, abstand: 30, breite: 97 },
        // Wohnungseingang am Ende des Gangs (Belkis, Foto 2). Breite und Lage geschätzt, Flügel links (Westen), öffnet nach innen
        { typ: "tuer", name: "Eingang", wand: 6, abstand: 19, breite: 97, hoehe: null, oeffnet: "innen", anschlag: "ende", geschaetzt: true },
        { typ: "durchgang", name: "Amir", wand: 5, abstand: 45, breite: 97 }, // endet 142 unter dem Durchgang (gemessen)
      ],
      objekte: [
        // Küchenzeile in der Einbuchtung: 160 lang, 60 tief, 3 Schränke. Von vorn gesehen links Spüle, rechts Kochfeld mit 2 Platten.
        { typ: "kueche", name: "Küche", wand: 12, abstand: 0, breite: 160, tiefe: 60, module: 3, spuele: "links", kochfeld: "rechts" },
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
    "Flur A: Länge oben, von der linken Ecke (WC) bis zur rechten Ecke",
    "Flur B: Breite links, von der oberen Wand bis zur Küche",
    "Flur C: oben – linke Ecke bis WC-Tür und bis Alia-Tür",
    "Flur D: rechte Wand – obere Ecke bis Wohnzimmertür, Tür bis zum Vorsprung",
    "Flur E: Durchgang zum Gang – Breite von Rahmen zu Rahmen (angenommen 89)",
    "Flur F: Eingangstür – Breite und Abstand zur rechten Ecke (Seite Amir)",
    "Flur H: Doppellinie links im Gang – Wohnungstür, Schrank oder Garderobe? Breite",
    "Küche: wie tief ist die Einbuchtung (von der Küchenfront bis zum Flur)?",
    "WC: Breite (Außenwand bis Wand zu Alia) und Tiefe (Tür bis Fenster)",
    "WC: Tür – Breite, Abstand zur Ecke; Fenster – Breite, Höhe, Brüstung",
  ],
};
