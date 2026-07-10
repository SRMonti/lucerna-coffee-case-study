# MUSTERLÖSUNG — Fall Phase 1
# Lucerna Coffee AG: "Ihre erste Woche"

*Wird nach der Phase-1-Diskussion und dem Theorieblock verteilt. Dies ist **eine starke Antwort, nicht die einzig vertretbare** — einige Ihrer Lösungen können mit anderen Schwerpunkten ebenso gültig sein. Nutzen Sie sie, um Struktur und Argumentation zu vergleichen, nicht um sich selbst anhand einer Vorlage zu bewerten. Alle Zahlen lassen sich auf die Falldokumente zurückführen.*

---

## Aufgabe 1 — Die Faktenbasis aufbauen

**Verlässlich** (einzige Quelle, maschinell erzeugt, keine definitorische Unklarheit): Bestellungen ~5'400/Monat; registrierte Kunden ~14'000; aktive Abonnenten ~3'200; AOV CHF 28; Werberechnungen CHF 95'000/Monat. Diese Zahlen stammen von Systemen, die tun, was Systeme tun — ihre eigenen Ereignisse zählen.

**Widersprüchlich** — zwei Widersprüche, einer sichtbar und einer verborgen:

1. *Juni-Umsatz: ~CHF 178'000 (Marketing) vs. ~CHF 150'000 (Finanzen).* Dies ist kein Fehler — die beiden Teams beantworten **zwei unterschiedliche Fragen**. Marketing fragt: *"Wie viel wurde bestellt?"* Finanzen fragt: *"Wie viel Geld ist tatsächlich angekommen?"*
   Stellen Sie sich zehn Bestellungen zu je CHF 28 auf dem Juni-Bildschirm vor. Acht werden versendet und das Geld wird abgerechnet. Die Karte eines Kunden wird abgelehnt — der Kaffee verlässt das Gebäude nie. Eine ist eine Testbestellung von Sanders' Team beim Checkout. Der Bericht des Marketings sagt CHF 280 (zehn Bestellungen wurden getätigt — wahr). Der der Finanzabteilung sagt CHF 224 (acht Zahlungen kamen an — ebenfalls wahr). Diese Lücke ist genau die ~18 % im Fall, und keine der beiden Zahlen ist falsch. Hinzu kommt das Timing: Eine Bestellung, die am 29. Juni aufgegeben wird und am 2. Juli abrechnet, landet im Juni des Marketings und im Juli der Finanzen.
   Der eigentliche Fehler des Unternehmens: Es wurde nie vereinbart, *welche Frage das Wort "Umsatz" beantwortet*.
2. *Der offensichtlich Verborgene:* ein gemischter ROAS von 4.2 bei CHF 95'000 Ausgaben impliziert, dass die Agenturen zusammen **~CHF 400'000 Umsatz in einem Kanal generiert haben, der ~CHF 150'000 eingenommen hat.** Die Agenturen beanspruchen rund 2.7× den Umsatz, der existiert. Hypothese: Jede Agentur ordnet ehrlich zu *innerhalb ihres eigenen überlappenden Fensters* — dieselbe Bestellung wird dreimal gutgeschrieben. Wie das in der Praxis passiert: Ein Kunde scrollt am Dienstag an einer Video-Werbung von Lucerna vorbei, sieht am Donnerstag einen Social-Post und googelt am Samstag "lucerna coffee" und klickt auf die Suchanzeige, um eine Bestellung für CHF 28 aufzugeben. Die Video-Agentur zählt sie (ein View innerhalb ihres 30-Tage-Cookies), die Social-Agentur zählt sie (ein View innerhalb ihres 1-Tage-View-Fensters), und die Search-Agentur zählt sie (ein Klick innerhalb ihres 30-Tage-Fensters) — gemäss Exhibit A folgt jede ihren eigenen angegebenen Regeln. Eine echte Bestellung, CHF 28 echter Umsatz, CHF 84 *gemeldeter* Umsatz. Multiplizieren Sie dieses Muster mit Tausenden von Bestellungen und die gemeldeten ROAS-Zahlen sind intern wahr und zusammen unmöglich. Konsequenz: Das Unternehmen steuert seine grössten diskretionären Ausgaben mit Zahlen, die nicht mit der Realität verglichen werden können.

**Fehlt** (unbekannt, und muss bekannt sein): Subscriber Churn (SubFlow könnte ihn melden; niemand zieht ihn). Warum das so wichtig ist: Bei 7 % monatlichem Churn ist rund ein Drittel der heutigen 3'200 Abonnenten — etwa 1'100 Personen — innerhalb von sechs Monaten weg. Jede Neuanmeldung ersetzt zuerst einen Abgänger, bevor etwas wächst; ohne diese Zahl können "8'900 Abonnenten bis Dezember" nicht geplant, sondern nur gehofft werden; CAC (nicht berechenbar, solange die Attribution kaputt ist); ein Kanal-P&L (niemand kann sagen, ob D2C überhaupt etwas *verdient*); Erstattungs-/Chargeback-Raten (sie liegen ungeöffnet in einem Postfach).

**Drei Probleme, in dieser Reihenfolge:**
1. **Eine Umsatzdefinition** — jede andere Zahl wird am Umsatz gemessen; bis "Umsatz" nur eine Sache bedeutet, kann kein Bericht verteidigt werden.
2. **Ehrliche Marketingmessung (CAC + de-duplizierte Attribution)** — die CHF 95'000/Monat sind **63 % des Kanalumsatzes**; es ist die grösste Entscheidung, die auf den schlechtesten Daten getroffen wird.
3. **Churn messen** — das Ziel des Verwaltungsrats erfordert eine jährliche Verdopplung; ob die Abonnentenbasis ein Eimer oder ein Sieb ist, entscheidet darüber, ob dies ein Wachstumsplan oder ein Hamsterrad ist.

## Aufgabe 2 — Den Satz des Verwaltungsrats messbar machen

Die Aussage hat drei Verpflichtungen — Wachstum (30 % des Gruppenumsatzes bis Ende Y4), Marge (Kanaldeckungsbeitrag über gemischtem Grosshandel ~22 %) und Schutz (Lieferperformance im Grosshandel). Jede Klausel muss mindestens eine Messgrösse besitzen; insgesamt acht genügen. Dies ist eine Strategie-zu-KPI-Kaskade in Miniatur — die Logik der Balanced-Scorecard/Hoshin aus dem Theorieblock angewendet auf einen Satz. Dargestellt als Aufschlüsselung entlang der Organisation, sodass jede Messgrösse unter dem Bereich und der Person hängt, der sie gehört (Klausel-Nachverfolgbarkeit als Tags beibehalten: **C1** Wachstum · **C2** Marge · **C3** Schutz):

```mermaid
flowchart TD
  S["<b>Strategie-Satz des Verwaltungsrats</b><br/><i>ein Satz, drei Verpflichtungen:<br/>C1 Wachstum · C2 Marge · C3 Schutz</i>"]

  S --> F["<b>Finanzen & Controlling</b><br/>CFO A. Keller<br/>Analytics: Controller D. Furrer"]
  S --> MK["<b>Marketing</b><br/>Head of Marketing M. Petrov"]
  S --> DG["<b>D2C / Digital</b><br/>Head of Digital L. Sanders"]
  S --> SL["<b>Sales B2B</b><br/>Head of Sales P. Winter"]

  F --> M1["#1 D2C Netto-Umsatz — C1 · wöchentlich<br/><i>Ziel: eine vereinbarte Definition;<br/>Run-Rate auf Verdopplungspfad (~2× in 12 Monaten)</i>"]
  F --> M2["#2 Anteil am Gruppenumsatz — C1 · monatlich<br/><i>Ziel: Kurs in Richtung 30 % bis Ende Y4</i>"]
  F --> M3["#3 Kanal-Deckungsbeitragsmarge — C2 · monatlich<br/><i>Ziel: über gemischtem Grosshandel (~22 %)</i>"]
  F --> M6["#6 LTV : CAC — C2 · vierteljährlich<br/><i>Ziel: ≥ 3 : 1 (Referenzblatt)</i>"]

  MK --> M4["#4 CAC, voll beladen — C2 · monatlich<br/><i>Ziel: zuerst ehrliche Baseline, dann reduzieren</i>"]

  DG --> M5["#5 Subscriber Churn — C1 · monatlich<br/><i>Ziel: zuerst messen, dann in Richtung<br/>Spitzenklasse treiben (&lt;4 %/Monat, Referenzblatt)</i>"]
  DG --> M8["#8 Reklamationsrate — C3 · monatlich<br/><i>Ziel: halten ≤ 8 pro 1'000 Bestellungen</i>"]

  SL --> M7["#7 Grosshandel OTIF — C3 · wöchentlich<br/><i>Ziel: halten ≥ 96.5 % (heutige Baseline)</i>"]

  M5 -. "speist" .-> M6
  M1 -. "Schlüsselstein: Definition speist #2, #3, #4, #6" .-> M3
  style S fill:#2b2b2b,color:#ffffff
  style M1 stroke-width:3px
```

Wie man es liest — folgen Sie einem beliebigen Zweig von oben nach unten: *Satz des Verwaltungsrats → Sales B2B (P. Winter) → #7 OTIF, wöchentlich, halten ≥ 96.5 % (C3)*. Ein Owner, ein Rhythmus, ein Ziel pro Massnahme. Der fette **#1** ist der Schlüsselstein: vier weitere Messgrössen erben seine Definition — deshalb als erstes reparieren.

| # | Messgrösse | Definition (der Teil, der fehlte) | Quelle | Owner | Freq. |
|---|---|---|---|---|---|
| 1 | D2C Netto-Umsatz | Netto abgerechnete Zahlungseingänge (nach Erstattungen, fehlgeschlagenen Zahlungen, Chargebacks), zugeordnet zum **Bestellmonat**; PSP-Gebühren sind Kosten, kein Umsatzabzug | PaySettle-Abstimm. mit ShopCloud | Controlling (Furrer) | wöchentlich |
| 2 | D2C Anteil am Gruppenumsatz | #1 annualisiert ÷ Gruppenumsatz | Controlling | Controlling | monatlich |
| 3 | D2C Deckungsbeitragsmarge | #1 − COGS − Fulfillment − Zahlungsgebühren, **vor** Marketing (Marketing als eigene Zeile ausgewiesen) | Controlling Build | Controlling | monatlich |
| 4 | CAC, voll beladen | (Werbeausgaben + Agenturgebühren) ÷ neue Kunden, **de-dupliziert, verankert an abgerechneten Bestellungen** | PaySettle-verankerte Attribution | Petrov, verifiziert von Controlling | monatlich |
| 5 | Subscriber Churn | Gekündigte ÷ aktive Abonnenten, pro Monat; Aufteilung in freiwillig vs. fehlgeschlagene Zahlungen | SubFlow-Billing | Sanders | monatlich |
| 6 | LTV : CAC | Deckungsbeitragsbasierter Lifetime Value ÷ #4 (benötigt zuerst #3 und #5) | Controlling | Controlling | vierteljährl. |
| 7 | Grosshandel OTIF | Vollständig + am zugesagten Datum, auf Bestellebene — **unveränderte Definition, jetzt im selben Bericht** | proMERA-ERP | Winter | wöchentlich |
| 8 | Reklamationsrate | Reklamationen ÷ 1'000 versendete Bestellungen | Service Log | Sanders | monatlich |

**Zuerst reparieren: die Umsatzdefinition (#1).** Sie ist der Nenner oder Input von #2, #3, #4 und #6 — reparieren Sie diese, und die halbe Tabelle erbt die Lösung.

## Aufgabe 3 — Eine Zahl vertrauenswürdig machen

**Die Zahl: Umsatz.** Bewusst anstelle von CAC gewählt — CAC kann erst ehrlich berechnet werden, wenn ein abgerechneter Umsatz existiert, an dem die Attribution verankert werden kann; der Umsatz ist der Schlüsselstein.

**Die Änderung:** Eine schriftliche Definition (gemäss #1 oben), in einem kurzen Meeting mit Keller, Petrov, Sanders und Furrer verabschiedet und protokolliert; eine **wöchentliche Abstimmungsroutine** — ShopCloud-Bestelldatensätze gegen PaySettle-Abrechnungen, jede Differenz einer benannten Komponente zugewiesen (storniert / fehlgeschlagen / Test / erstattet / Timing); der Bruttowert des Marketings überlebt, umbenannt als operativer Frühindikator, sodass niemandes Zahl "getötet" wird. Sanders' Team markiert Testbestellungen bei der Erstellung — ein Fünf-Minuten-Fix, der eine permanente Verunreinigung beseitigt.

**Die Koalition** (Sie können niemanden anweisen — also muss jeder Teilnehmer gewinnen):

| Person | Anfrage | Deren Gewinn |
|---|---|---|
| Furrer | Seine private Datei wird zur offiziellen Routine | Anerkennung; die Arbeit, die er "seit Februar" alleine gemacht hat, wird legitimiert — Ihr erster und einfachster Verbündeter |
| Sanders | Testbestellungen markieren; eine Definition tolerieren | Weniger Finanzeskalationen; ihre operativen Zahlen bleiben unangetastet |
| Petrov | Den Anker des abgerechneten Umsatzes akzeptieren | Präzise formuliert: *Die Fenster der Agenturen sind das Problem, nicht seine Kompetenz* — er gewinnt ein verteidigbares Budget statt eines unverteidigbaren |
| Keller | Die Definition im Vorstandsbericht vorschreiben | Die Zahl, hinter der sie endlich stehen kann |

**Überprüfung, vier Wochen später:** Zwei aufeinanderfolgende wöchentliche Abstimmungen, bei denen die Brutto-Netto-Lücke vollständig durch benannte Komponenten erklärt wird, mit einem unerklärten Rest von unter 2 %. Wenn sich der Rest nicht schliesst, ist der Rest selbst die Erkenntnis — eskalieren Sie diese spezifische Komponente, verhandeln Sie die Definition nicht neu. (Plan, Do, Check, Act — Sie haben nun eine volle Schleife durchlaufen; der Theorieblock hat ihr den Namen gegeben.)

---

## Häufige Fallstricke, die wir beobachtet haben (und warum sie wichtig sind)

1. **Die Agenturzahlen für bare Münze nehmen.** Der wichtigste Einzelschritt in Phase 1 kostet eine Multiplikation: 4.2 × CHF 95'000. Wenn Ihre Faktenbasis die CHF 400'000-Unmöglichkeit nicht enthielt, blieb das wichtigste Problem im Fall unsichtbar.
2. **Das Integrationsprojekt vorschlagen.** "Die Systeme verbinden / ein Data Warehouse bauen" ist eine 12-Monats-Antwort auf eine 4-Wochen-Frage — und die Probleme von Phase 1 sind definitorischer, nicht technischer Natur. (Beachten Sie, was das Unternehmen bis September tatsächlich behoben hat: Definitionen und Routinen. Das Skript, das Postfach und das ID-Chaos waren alle noch da — merken Sie sich das.)
3. **Das 20-KPI-Dashboard.** Aufgabe 2 hat Sie aus gutem Grund auf acht beschränkt: Jede Messgrösse ohne Owner, Quelle und schriftliche Definition ist Mess-Theater. Das Unternehmen *hatte* bereits genügend Zahlen; es fehlte an Bedeutung.
4. **Definitionen ohne Brutto/Netto und Timing.** Eine KPI-Liste, die "Umsatz, monatlich" angibt, wiederholt genau den Fehler, den das Unternehmen gemacht hat. Die Präzision *ist* das Deliverable.
5. **Petrov zum Bösewicht machen.** Pläne, die auf einer "Konfrontation mit Marketing" basieren, sterben im ersten Meeting und ignorieren die Fakten: Petrovs Zusammenfassung ist arithmetisch getreu zu Berichten, die einzeln ehrlich sind. Greifen Sie die Attributionsmechanik an, und er wird zum Profiteur; greifen Sie ihn an, und Sie haben Ihr einziges Mandat an einen Feind verschwendet.
6. **Die Lösung ohne die Routine.** Eine einmalige Abstimmung beweist den Juni; die *wöchentliche* Routine hält jeden zukünftigen Monat bewiesen. Wenn Ihre Aufgabe 3 keinen wiederkehrenden Mechanismus und kein benanntes Prüfdatum hatte, driftet die Zahl zurück — Vertrauen verfällt schneller als es sich aufbaut.
