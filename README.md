# Rezept-App Familie

Jede Woche passende Rezepte – für **jeden Haushalt** einstellbar. Wochenplan mit über 300 Rezepten, Einkaufsliste, Kochanleitung und Vorrat („Was ist noch da?“).
Läuft im Browser und lässt sich auf iPhone, iPad und Android wie eine App installieren.
**Kein Konto, keine Anmeldung: Alle Daten bleiben auf dem jeweiligen Gerät.**

## Neu in Version 2.4

- **Daumen pro Person:** Im Wochenplan oder im Rezept 👍 oder 👎 geben. 👍 kommt öfter, 👎 deutlich seltener, und zwar nur, wenn die Person an dem Tag mitisst. Die Daumen ersetzen die Sterne: 4–5 Sterne wurden zu 👍, 1–2 Sterne zu 👎, 3 Sterne zählen als neutral.
- **Gleich etwas anderes:** Bei 👎 im Wochenplan schlägt die App auf Wunsch sofort ein anderes Gericht für den Tag vor.
- **Lernt mit:** Haben mehrere ähnliche Gerichte (z. B. Suppen, Nudeln, Fisch) denselben Daumen, kommen solche Gerichte insgesamt etwas öfter oder seltener. Was die App gelernt hat, steht unter ❤️ Favoriten.
- **🚫 Nie mehr vorschlagen:** Sperrt ein Rezept ganz (früher 👎 „Nicht so gut“). Bisher gesperrte Rezepte bleiben gesperrt.
- **Mehr Abwechslung:** Was in den letzten Wochen schon im Plan stand, wird zurückgestellt, auch wenn es nicht als gekocht markiert wurde.

## Neu in Version 2.3

- **Rezept per Link:** Unter „Eigenes Rezept“ (＋ bei den Rezepten oder unter ⚙️ Mehr) einen Link einfügen, z. B. von Chefkoch, REWE oder Lecker. Name, Zutaten, Zubereitung, Zeit und Personenzahl werden ins Formular übernommen, du prüfst und speicherst. Der Link zum Original bleibt beim Rezept.
- **Rezept per Foto:** Ein Rezept aus Kochbuch oder Zeitschrift abfotografieren, der Text wird ausgelesen und eingetragen, auch wenn Zutaten und Zubereitung nebeneinander stehen. Bis zu 4 Bilder bleiben beim Rezept, z. B. auch ein Foto vom fertigen Essen.
- **Rezept als Text:** Kopierten Rezepttext einfügen, die App sortiert Zutaten und Schritte.

## Neu in Version 2.2

- **Mehrere Märkte pro Woche:** Im Wochenplan unter „🏪 Einkaufen bei“ die Märkte dieser Woche antippen (z. B. Aldi Süd + Hit). Nur deren Angebote fließen in die Vorschläge ein, der Einkaufszettel wird nach diesen Märkten sortiert. Die Auswahl wird für die nächste Woche übernommen.
- **Alle Märkte:** Aldi Süd, Aldi Nord, Lidl, Penny, Netto, Norma, Rewe, Edeka, Kaufland, **Hit**, Globus, Marktkauf, tegut, Famila, Wasgau oder ein eigener Markt.
- **Tage tauschen:** Bei einem Tag auf **⇅** tippen und dann den Tag antippen, mit dem getauscht werden soll (z. B. Di ⇄ Do). Am Computer geht es auch per Ziehen. Wer mitisst, bleibt beim Tag; die App warnt, wenn das Rezept danach nicht mehr passt.
- **Low Carb:** Neue Richtung 🥑 „Low Carb“ und Filter in den Rezepten, dazu **52 neue Low-Carb-Rezepte** (ohne Nudeln, Reis, Kartoffeln und Brot, meist mit vegetarischer Ersatz-Portion).
- **Gemeinsame Codebasis:** „Rezept-App“ und „Rezept-App Familie“ sind jetzt funktional identisch. Unterschiedlich ist nur `js/config.js` (Name, Speicher, Voreinstellung). Mit `tools/sync.sh ../anderes-repo` wird der gemeinsame Code übertragen.
- In der Einrichtung ist jetzt auch **Hit** wählbar.

## Einrichtung beim ersten Start

Ein Assistent fragt Schritt für Schritt ab (alles später unter ⚙️ **Mehr** änderbar):

1. **Wer isst mit?** Beliebig viele Personen, je mit
   - Ernährungsform: isst alles, nur mageres Fleisch, kein Schweinefleisch, nur Geflügel & Fisch, pescetarisch, vegetarisch, vegan oder individuell
   - Allergien/Unverträglichkeiten: Gluten, Laktose, Milcheiweiß, Ei, Erdnüsse, Nüsse, Fisch, Krebstiere, Weichtiere, Soja, Sellerie, Senf, Sesam
   - Was sie nicht mag (Auswahl + freie Eingabe), Milch-Ersatz
   - Portionsgröße (kleines Kind, Kind, erwachsen, großer Hunger) und ob sie normalerweise mitisst
2. **Essen & Zeit:** Mittag- oder Abendessen, Kochtage, maximale Kochzeit unter der Woche und am Wochenende, Budget
3. **Küche:** welche Geräte vorhanden sind (Herd, Ofen, Airfryer, Thermomix & Co., Grill, Plancha, Pizzastein, Dutch Oven …)
4. **Einkauf & Wetter:** Märkte frei wählbar (Aldi Süd/Nord, Lidl, Penny, Netto, Norma, Rewe, Edeka, Kaufland, Hit, Globus, Marktkauf, tegut, Famila, Wasgau oder eigener Markt) und Postleitzahl/Ort fürs Wetter

Wer schon Daten hat (z. B. Backup der ersten Rezept-App oder von einem anderen Gerät), kann sie gleich auf der Startseite laden.

## Funktionen

| Bereich | Was drin ist |
|---|---|
| **Wochenplan** | Pro Tag antippen, wer mitisst. Unter der Woche schnell, am Wochenende mehr Zeit. Tage festhalten 🔒, einzelne Tage neu würfeln. Die gleiche Gemüse-Hauptzutat (z. B. Brokkoli) kommt möglichst nicht mehrmals pro Woche |
| **Richtung pro Tag** | 🧭 Für einen Tag eine Richtung vorgeben: Italienisch, Asiatisch, Hausmannskost, Mexikanisch, Orientalisch, Suppe, Salat, Auflauf, Pfanne, Nudeln, Kartoffeln, Reis, Grillen, Vegetarisch, Fisch, schnell, Resteessen … oder „mit Zutat X“ und eigene Richtungen. Gilt nur für diese Woche |
| **Allergien & Ernährung** | Unpassende Rezepte fallen raus. Bei Gluten/Laktose kommen glutenfreie bzw. laktosefreie Produkte auf die Liste, bei vegan/Milcheiweiß pflanzliche Alternativen (Haferdrink, Hafer-Cuisine, Sojajoghurt …) |
| **Ersatz-Portion** | Wer das Fleisch nicht isst, bekommt automatisch eine vegetarische Ersatz-Portion – kein zweites Gericht nötig |
| **Portionen** | Mengen nach Portionsgröße: ein Kleinkind zählt halb, großer Hunger anderthalb |
| **Was ist noch da?** | Vorrat eintragen (mit Menge), „⏰ muss bald weg“ markieren. Vorschläge nutzen bevorzugt diese Zutaten, „Daraus kochen“ zeigt passende Rezepte, die Einkaufsliste zieht Vorhandenes ab. Nach dem Kochen fragt die App, was verbraucht ist |
| **Wetter & Saison** | 16-Tage-Vorhersage (Open-Meteo): Grillen bei Grillwetter, Leichtes bei Hitze, Deftiges bei Kälte. Spargel im Frühling, Kürbis im Herbst … |
| **Budget & Angebote** | Budget pro Woche, Prospekt-Links der eigenen Märkte, Angebote antippen → passende Rezepte werden bevorzugt |
| **Rezept** | Zutaten für die Runde, Schritt-für-Schritt, Kochmodus (Bildschirm bleibt an), teilen |
| **Einkaufsliste** | Nach Markt und darin nach Abteilung sortiert (oder nur nach Abteilung). Angebote landen beim Markt, bei dem sie eingetragen wurden, der Rest beim Standardmarkt. Mit ⇄ umsortieren, die App merkt sich das (z. B. „Hackfleisch immer Lidl“). Abhaken, eigene Einträge, teilen |
| **Favoriten** | ❤️ Favoriten, 👍👎 pro Person, was die App daraus gelernt hat, 🚫 „Nie mehr vorschlagen“, zuletzt gekocht |
| **Eigene Rezepte** | Per 🔗 Link, 📷 Foto, kopiertem Text oder Formular anlegen (Rezept für beliebig viele Personen, wird umgerechnet). Mit Bildern und Link zum Original |
| **Daten** | Backup exportieren/laden, z. B. für ein zweites Gerät |

## Einrichtung auf GitHub (einmalig)

GitHub Pages geht bei kostenlosen Konten nur mit **öffentlichen** Repositories:

1. **Settings → Pages**: *Source = Deploy from a branch*, *Branch = `main`*, Ordner **`/ (root)`** → *Save*.
2. Nach 1–2 Minuten erscheint der Link: `https://fuhrmann81.github.io/Rezept-App-Familie/`.

Diesen Link kann man an andere Familien weitergeben – jeder richtet die App für sich selbst ein. Suchmaschinen sind ausgeschlossen (`robots.txt`, `noindex`), und es liegen keine privaten Daten im Repository.

Die App nutzt eine eigene Datenbank und eigene Offline-Dateien, sie kommt der ersten Rezept-App (gleiche Domain) also nicht in die Quere.

## Auf dem Handy installieren

- **iPhone/iPad:** Link in Safari öffnen → Teilen-Symbol → **„Zum Home-Bildschirm“**.
- **Android:** Link in Chrome öffnen → Menü ⋮ → **„App installieren“**.

## Grenzen (ehrlich)

- **Rezept per Link** klappt bei den meisten Rezeptseiten, aber nicht bei allen (z. B. hinter Bezahlschranken). Die Adresse geht zum Auslesen an den kostenlosen Dienst [Jina Reader](https://jina.ai/reader), weil ein Browser fremde Seiten nicht direkt lesen darf. Klappt es nicht: Text kopieren und einfügen.
- **Fotos** werden nur auf dem Gerät ausgelesen (beim ersten Mal werden ca. 5 MB geladen). Gedruckter Text klappt gut, Handschrift meist nicht.
- **Allergien** werden über Zutatennamen erkannt. Das ersetzt nicht den Blick auf die Packung (versteckte Zutaten, Spuren).
- **Angebote** werden nicht automatisch geladen: Die Märkte bieten keine offizielle Schnittstelle. Die App verlinkt die Prospekte, die Angebote tippt man in Sekunden an. Falls ein Prospekt-Link nicht mehr stimmt: unter Mehr → Märkte mit ✏️ ändern.
- **Kosten** sind grobe Schätzungen pro Portion (günstig ≈ 1,80 €, mittel ≈ 3 €, teurer ≈ 4,50 €).
- **Wetter** braucht Internet. Ohne Ort oder Internet plant die App nach Jahreszeit.

## Updates

Neue Versionen ins Repository pushen. Beim nächsten Öffnen erscheint „Neue Version verfügbar → Aktualisieren“. Bei jeder Änderung `VERSION` in `sw.js` erhöhen.

## Rezeptformat (für eigene Rezepte und `js/data/*.js`)

```
# Titel
@ Minuten | Kosten g/m/t | Protein | Geräte | Saison (fr,so,he,wi oder ganz) | Tags
+ 300 g Reis                 Zutat für 4 Personen
+ *500 g Hähnchenbrust       * = Hauptprotein (wird bei Ersatz-Portionen weniger)
- Schritt
v 100 g Halloumi | Hinweis   vegetarische Ersatz-Portion für 1 Person
! Tipp
```

Protein: `veg, huhn, pute, rind, schwein, hack, wurst, fisch, lamm` · Geräte: `herd, ofen, mikro, grill, plancha, wok, pizza, dreh, waffel, dutch, optigrill, airfryer, brot, tm` (`-` = keins)

## Ideen für später

- KI-Rezepte: jede Woche ganz neue Rezepte passend zu Angeboten und Vorlieben
- Abgleich zwischen Geräten einer Familie
- Frühstück/Abendessen zusätzlich planen

## Technik

Reines HTML/CSS/JavaScript ohne Build-Schritt. Daten in IndexedDB, offline per Service Worker, Wetter und Ortssuche von [Open-Meteo](https://open-meteo.com/). Allergien, Ernährungsformen und Ersatzprodukte stehen in `js/diet.js`.
