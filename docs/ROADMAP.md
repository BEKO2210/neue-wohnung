# Neue Wohnung – Roadmap

Online: https://beko2210.github.io/neue-wohnung/ · lokal: `index.html` (braucht Internet für three.js vom CDN).
Daten: `wohnung.js` (cm, Grundriss x→Ost, y→Süd, Norden = Wohnzimmer-Fensterwand).

## Kompass
1. Alle Räume aufnehmen (Skizze + Fotos je Raum).
2. Offene Maße nachmessen (Liste in `wohnung.js → offen`).
3. Räume über Wandstärke/Flur aneinanderlegen (`ursprung` je Raum).
4. Möbel einsetzen (Maße der eigenen Möbel). Editor steht: Vorlagen, eigene Maße, Ziehen, Drehen, Link teilen.

## Räume
- [x] Wohnzimmer – 12,6 m², L-Form, Skizze + 2 Fotos (2026-12-20)
- [x] Alia – 9,0 m², 345 × 262, Pfeiler 43 × 10 an der Fensterwand, Heizung 50 × 100 × 18 gemessen, hohe Fenster, Skizze + 3 Fotos (2026-12-20); Lage noch offen
- [ ] Flur – Skizze ohne Maße da (docs/skizze-flur.jpg): Türen WC, Alia, Wohnzimmer, Amir, Küche. Maße fehlen
- [x] Amir – 7,3 m², Vorsprung 36 × 16, Fliesen (2026-12-20)
- [x] Küche – Küchenzeile 160 × 60, 3 Schränke, Spüle links, Kochfeld 2 Platten rechts (2026-12-20)
- [x] WC – 188 × 262 in der Ecke oben links zwischen Flur-Ende und Alia, Tür vom Flur, Fenster gegenüber an der Außenwand (Belkis, 2026-12-20); Maße abgeleitet
- [ ] Weitere Räume

## Abnahmekriterien
- Jeder Raum: Wände schließen ohne Lücke (Summe gegenüberliegender Seiten ±2 cm).
- Kein Wert ohne Kennzeichnung: gemessen = blau, angenommen = orange.

## Genom (Gelerntes, wird nie gelöscht)
- Skizzen-Teilmaße an einer Wand sind Wand | Fenster | Wand, nicht automatisch mehrere Fenster → Fotos zum Gegenprüfen anfordern (Wohnzimmer: „1,25 / 1,25“ war Wand + ein Fenster).
- Kleine Summenfehler (2 cm) offen ausweisen statt stillschweigend glätten.
- Fotos klären Fensterhöhen: Alia hat hohe Souterrain-Fenster. Geschätzte Werte im Datensatz mit `geschaetzt: true` markieren, damit sie orange bleiben.
- Raumlage erst über den Flur festlegen. Bis dahin liegen die Räume nebeneinander, ohne Behauptung zur echten Lage.
- Wände als Gehrungs-Prismen bauen (Außenkontur um Wandstärke versetzt), nicht als einzelne Quader: Quader lassen an Außenecken Lücken und überlappen an Innenecken.
- Fenster über der Schnitthöhe (1,20 m) verschwinden sonst. Darum zeigt jetzt ein blauer Fensterbalken auf der Schnittkante jedes Fenster.
- Flache Pfeiler/Vorsprünge (Tiefe < Wandstärke) nicht als Umriss-Ecke modellieren, sondern als Objekt `pfeiler`, sonst überlagern sich die Wandstücke.
- Handy zuerst: Raum-Chips oben, Daumenleiste unten, Blätter von unten, Maße nur für den gewählten Raum. Ein Panel über der Szene ist auf 412 px unbenutzbar (Belkis: „katastrophal“).
- Touch: Möbel antippen = auswählen, ziehen nur am ausgewählten Möbel ab 8 px. OrbitControls muss jeden Pointer sehen, sonst gehen Zwei-Finger-Gesten kaputt (Fund von Codex).
- Räume nicht nach Belag einfärben: Belkis will einen einheitlichen Boden in allen Räumen.
- Lage der Räume aus der Flur-Skizze: Türanschläge und Fensterseite gegenprüfen (Wohnzimmer und Amir 90° gedreht, Fenster beide nach Osten). Amir und Wohnzimmer liegen Wand an Wand (Belkis).
- Möbel als echte Formen (Ecksofa L, Sofa mit Lehne, Bett mit Matratze, runde Teppiche/Tische) statt Klötzen. Katalog nach Räumen sortiert; Form und Seite stehen mit im Link.
- Küche = Küchenzeile 160 × 60 in der Einbuchtung im Flur (Belkis), fest eingebaut als Objekt `kueche`.
- Flur-Fotos mit Blickrichtung sind Gold: Foto aus Amirs Tür + Foto vom Eingang haben Durchgang, Gang (135 × 145) und Eingang eindeutig gemacht. Nachgemessene Abstände immer gegen beide Räume prüfen (Amir-Tür 45…142 unter dem Durchgang).
