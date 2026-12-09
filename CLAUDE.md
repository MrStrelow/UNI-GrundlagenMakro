# UNI-GrundlagenMakro (PS Einführung in die Makroökonomik, Uni Innsbruck)

Gemeinsame Regeln: `../CLAUDE.md` (Sprache, Bloom-Operatoren, Abschnitt „Universität“). Anrede **„Sie“**.

## Aufbau
* `L0xThema/Skripten/`: HTML-Folien `L0x.n_Name.html` und `L0x-WirMerkenUns.md`.
* `L0xThema/Aufgaben/`: `Aufgabe<N>.pdf`, `latex/ex<N>.tex`, Daten; `Loesung/Aufgabe<N>_Loesung.pdf` + `latex/`.
* `Testvorbereitung/`: `Test1_aufgabensammlung`, `Probetest`; Test 2/3 je Kursmodus in `WS/` (Exenberger) und `SS/` (Breitenlechner).
* Öffentlich: **keine** Testangaben, Testlösungen, Noten, Teilnehmerlisten, Videos, Bücher oder fremde Folien/Artikel.
  Die bleiben auf Google Drive (`G:\My Drive\uni\Ph.D\teaching\01_Grundlagen Makro\PS\`).

## Folien (HTML)
* Gemeinsames Layout in `z_assets/folien.css` und `folien.js`, Formeln mit KaTeX (cdnjs).
* Jede Folie: `.zwei` mit **links `.fokus`** (Herleitung oder Grafik) und **rechts `.hilfe`** (das Hilfsmittel: die Grafik zur
  Herleitung bzw. die Formeln zur Grafik). Der Fokus ist immer links.
* Herleitungen als `ol.herleitung`, je Schritt eine Zeile mit `.warum` (ökonomische Begründung).
* Schrittweise einblenden mit `data-s="n"` (auch in Grafiken als `"s": n`).
* Grafiken: `<div class="graph" data-spec='{…}'>`, Koordinaten 0…10, Elemente siehe Kopf von `folien.js`.
  Schnittpunkte nachrechnen, bevor sie eingetragen werden.
* Notation wie in den Übungen: \(C = c_0 + c_1(Y - \bar T)\), \(I = b_0 + b_1 Y - b_2 i\), Zinssteuerung \(i = \bar i\).

## Bewertung
* Der HTL-Grading-Helper liest den Stoff für Tests aus diesem Repo (`src/vorlagen/uni_stoff_GrundlMakro.md`).
