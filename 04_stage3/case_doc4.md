# FALLDOKUMENT 4
# Lucerna Coffee AG: Was tatsächlich da ist

*Alle Unternehmen, Personen, Marken und Systeme in diesem Fall sind fiktiv. Jegliche Ähnlichkeit mit realen Einheiten ist rein zufällig. Zahlen dienen der Veranschaulichung.*

*Dieses Dokument schliesst den in den Dokumenten 1–3 begonnenen Fall ab. Es ist nun April von Y1 — vier Monate nach der Dezember-Krise.*

*Lesezeit: ca. 7 Minuten. Sie werden die Aufgabe am Ende dieses Dokuments in Paaren in der im Unterricht bereitgestellten Analyseumgebung bearbeiten.*

---

## Was der Winter brachte

Das Programm, das Sie im Januar vorgeschlagen hatten, hielt, und ebenso dessen Deadline. Der Verwaltungsrat genehmigte den Plan — einschliesslich der Klausel, von der insgeheim alle erwarteten, dass sie auf die Probe gestellt würde: Wenn die Lieferperformance des Grosshandels bis Ende Februar nicht wieder über 96 % läge, würde die Werbung automatisch gedrosselt. Im Januar wurden die Massnahmen nacheinander eingeführt: ein schriftlicher Pick-and-Pack-Standard und damit zum ersten Mal überhaupt eine Grundlage, um die temporären Mitarbeitenden zu trainieren; die Paketbereitstellung verschwand endgültig aus der Grosshandelsladezone; ab dem ersten Februar durfte kein Webshop-Produkt mehr in den Verkauf gehen, ohne dass das Artikel-Mapping stand — die Dezember-Geschenkbox erhielt ihr Mapping noch am selben Tag; und Mitte Februar ersetzte die IT den nächtlichen Import durch eine Version, die weiss, was sie bereits importiert hat, und jeden Morgen meldet, was sie getan hat. Die Erstattungs-Taskforce baute die Warteschlange bis Mitte März komplett ab.

Beim Checkpoint Ende Februar lag die OTIF-Rate des Grosshandels bei **96.1 %**. Die Drosselung wurde nie gezogen. Petra Winter las die Zahl im wöchentlichen Bericht, den sie nun erhält, und antwortete mit genau vier Wörtern: *"Sorgen Sie dafür, dass das so bleibt."* ("Keep it that way.")

Die Fehlerrate erzählte eine ähnliche Geschichte — 4.7 % im Februar, 4.1 % im März und, was für jeden, der die an der Packlinie ausgehängten täglichen Zahlen beobachtete, noch auffälliger war: *ruhiger*: Die wilden tageweisen Schwankungen vom Dezember hatten sich seit Mitte Februar sichtbar geglättet.

## Die Frage, die bleibt

Die Zahlen im April sind gut. Die Bestellungen liegen bei rund 19'500 pro Monat; die aktiven Abonnemente haben 11'400 überschritten; die Akquisitionskosten liegen bei CHF 27 und die monatlichen Kündigungen bei 4.8 %. Der Monatsabschluss ist auf zwölf Arbeitstage gesunken — besser als die vierzehn im Dezember, aber immer noch nicht das, was man als gut bezeichnen würde.

Und doch hängen zwei Fragen über dem Quartal, und eigentlich sind es dieselbe Frage.

Die erste ist klein und scharf. Der OTIF-Wert im April lautet **95.8 %** — drei Zehntel unter dem Februar-Checkpoint. Winter bemerkte es innerhalb von einer Stunde. Rutscht der Prozess bei steigendem Volumen wieder ab, oder ist das das normale Atmen einer Zahl, die niemals perfekt stillstehen wird? Niemand im Gebäude kann das mit etwas Besserem als einer Meinung beantworten — und Meinungen haben bei dieser speziellen Zahl eine Vorgeschichte.

Die zweite ist gross und teuer. Die Arithmetik der Strategie ist nicht verschwunden: Auf dem aktuellen Pfad landet der *nächste* Dezember bei etwa dem **Doppelten des Volumens vom letzten Dezember**. Der Verwaltungsrat hat ein Entscheidungs-Gate für Q2 gesetzt — eine zweite Konsumenten-Abpacklinie oder ein Co-Packer für die Spitzen — und Keller hat ihre Position klar gemacht: *"Letzten Januar habe ich dem Verwaltungsrat einen Mechanismus, einen Zeitplan und eine messbare Austrittsbedingung versprochen, und wir haben alle drei geliefert. Ich werde im Juni nicht mit einem Bauchgefühl zurückkehren. Entweder können wir zeigen, dass dieser Prozess stabil ist und sagen, was er tragen kann — oder wir können es nicht, und dann ist das die Erkenntnis."*

## Die Sandbox

Genau deshalb hat Keller in der zweiten Aprilwoche etwas abgezeichnet, was das Unternehmen noch nie hatte: eine Arbeitskopie von allem, an einem Ort. Der IT-Lead hat sie über ein Wochenende extrahiert; Sie haben die Analyseumgebung am Montag aufgesetzt.

Was in der Sandbox landete, ist ein ehrlicher Export, kein aufpolierter: Die kompletten Bestell- und Kundendaten von ShopCloud; die Abonnemente von SubFlow und jedes Billing-Event, das jemals lief; die Bestelltabellen des ERPs, *wie das nächtliche Skript sie über siebzehn Monate geschrieben hat — einschliesslich allem, was es zweimal geschrieben hat*; die PaySettle-Abrechnungsdateien direkt aus dem gemeinsamen Postfach aneinandergehängt; die monatlichen Berichtszahlen der Agenturen in eine Tabelle abgetippt; das Fehlerprotokoll der Abpackstation, das erst ab Oktober digital existiert — davor war es Papier, und das Papier wurde nie abgetippt; und Daniel Furrers private Kunden-Matching-Datei, zu gut siebzig Prozent vollständig, die zwei Jahre lang die einzige Brücke war, die irgendjemand zwischen drei Systemen hatte, die keinen einzigen gemeinsamen Identifier teilen.

"Nichts wurde bereinigt", sagte Keller, als sie Ihnen den Zugriff übergab. "Das ist Absicht. Ich will für einmal sehen, was tatsächlich da ist."

Furrer kam am selben Nachmittag an Ihrem Schreibtisch vorbei und betrachtete die Tabellenliste einen langen Moment. "Zwei Jahre", sagte er, "und dies ist das erste Mal, dass alles an einem Ort ist. Ich habe Fragen, die ich aufgespart habe."

---

## Ihre Aufgabe (Phase 3)

Arbeiten Sie in Paaren in der Analyseumgebung. Jedes Tool oder Hilfsmittel, das Sie nützlich finden, ist erlaubt — die Umgebung gehört Ihnen. Bereiten Sie Ihre Erkenntnisse für eine kurze Plenardiskussion vor.

**Aufgabe 1 — Endlich eine einzige Zahl.**
Rekonstruieren Sie den Juni von Y0 aus den Rohdaten: Die Umsatzzahl des Marketings, die Zahl der Finanzen, und die vollständige Brücke dazwischen in Franken, Komponente für Komponente.

**Aufgabe 2 — Den Schmutz wiegen.**
Finden und zählen Sie jede Art von Datenfehler im Export (duplizierte Bestellungen, ungemappte Artikel, verstümmelte Datensätze, nicht-abgleichbare Kunden), ordnen Sie diese nach geschäftlichen Auswirkungen (Business Impact) und verbinden Sie Ihr Ranking mit den Fehlerkategorien vom Dezember. Testen Sie die Behauptung: *Die Datenfehler und die physischen Fehler sind dieselben Fehler.*

**Aufgabe 3 — Kellers Frage beantworten.**
Bestimmen Sie anhand des täglichen Fehlerprotokolls, ob sich der Prozess nach den Februar-Massnahmen wirklich verändert hat — und ob er nun innerhalb eines vorhersehbaren Bandes stabil ist. Wenden Sie dieselbe Linse auf die 95.8 % OTIF im April vs. 96.1 % im Februar an, und schliessen Sie mit einem Slide für das Juni-Gate des Verwaltungsrats: Was der Prozess zuverlässig tragen kann.

---

## Exhibit A — Das Inventar der Sandbox (wie geladen)

| Export | Quellsystem | Inhalt | Ca. Zeilen |
|---|---|---:|---:|
| Orders + customers + order lines | ShopCloud | Jede jemals getätigte Bestellung, alle Status, beide Kanäle | ~172'000 / ~49'000 / ~195'000 |
| Subscriptions + billing events | SubFlow-Billing | Komplette Historie inkl. fehlgeschlagener und wiederholter Abrechnungen | ~16'000 / ~119'000 |
| Orders + order lines + customers + articles | proMERA-ERP | Wie vom nächtlichen Skript geschrieben, Nov Y-1 – Mar Y1 | ~145'000 / ~175'000 / ~35'000 / 14 |
| Settlement transactions | PaySettle | Charges, Refunds, Chargebacks, Gebühren; je eine Zeile | ~296'000 |
| Agency report figures | Marketing (abgetippt) | Monats-Spend + gemeldeter zugeordneter Umsatz pro Agentur | 51 |
| Packing error log | Production | Digital ab 1. Okt Y0; davor Papier, nie digitalisiert | ~4'400 |
| Customer-matching file | D. Furrer | Partielles systemübergreifendes Mapping, gemischte Konfidenz | ~11'300 |

## Exhibit B — Wo wir stehen (April Y1 vs. Februar-Checkpoint)

| Messgrösse | Ende-Feb-Checkpoint | April Y1 |
|---|---:|---:|
| Grosshandel OTIF | **96.1 %** | **95.8 %** |
| D2C Bestell-Fehlerrate | 4.7 % (Feb) → 4.1 % (Mar) | tendiert knapp unter 4 % |
| D2C Bestellungen / Monat | ~15'800 (Feb) | ~19'500 Run-Rate |
| Aktive Abonnenten | ~10'400 | 11'400 |
| Customer Acquisition Cost | ~CHF 28 | ~CHF 27 |
| Subscriber Churn / Monat | ~5.1 % | 4.8 % |
| Monatsabschluss | 13 Arbeitstage | 12 Arbeitstage |
| Erstattungsrückstand | bereinigt bis Mitte März | — |

*Q2-Kapazitäts-Gate des Verwaltungsrats: Juni. Auf dem Pfad der Strategie liegt der nächste Dezember bei ≈ 2× Volumen des letzten Dezembers.*

---

## Anhang — Begriffe

Alle Begriffe aus den Anhängen der Falldokumente 1–3 gelten weiterhin. In diesem Dokument werden keine neuen Begriffe eingeführt; die Analyseumgebung und die dazugehörige Theorie-Session führen die verbleibenden Methoden dieses Kurses ein.
