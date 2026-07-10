# MUSTERLÖSUNG — Fall Phase 2
# Lucerna Coffee AG: "Ein etwas anderes Gespräch"

*Wird nach der Phase-2-Diskussion und dem Theorieblock verteilt. Dies ist **eine starke Antwort, nicht die einzig vertretbare** — einige Ihrer Lösungen können mit anderen Schwerpunkten ebenso gültig sein. Nutzen Sie dieses Dokument, um Struktur und Argumentation zu vergleichen, nicht um sich selbst anhand einer Vorlage zu bewerten. Alle Zahlen lassen sich auf die Falldokumente zurückführen.*

---

## Aufgabe 1 — Den Fluss kartieren

**Die Karte.** Der D2C Order-to-Cash-Prozess, wie er tatsächlich abläuft:

```mermaid
flowchart LR
  A[Kundenbestellung<br/>ShopCloud] --> B[Zahlungsautorisierung<br/>PaySettle]
  S[Abo-Erneuerung<br/>SubFlow-Billing] --> B
  A -->|nächtliches Skript<br/>schlägt 1-2x/Woche fehl, Neustart| C[Bestellimport<br/>proMERA-ERP]
  S -.->|eigene Kunden-IDs,<br/>kein ERP-Link| C
  C -->|Bundle-Auflösung<br/>von Hand, veraltete Liste| D[Pick & Pack<br/>Beutellinie, 600/Tag]
  D --> E[Versand<br/>geteilte Ladezone<br/>mit Grosshandel]
  E --> F[Lieferung]
  F -->|Reklamationen| G[Service<br/>2 von 6 FTE]
  B -->|Abrechnungsdateien<br/>an gemeinsames Postfach| H[Manuelle Abstimmung<br/>Furrer]
  G -->|Erstattungen| H
  H --> I[Monatsabschluss<br/>14 Arbeitstage]
```

**Wo Fehler entstehen vs. wo sie entdeckt werden** — der analytische Kern dieser Aufgabe:

| Prozessschritt | Fehler, die hier *entstehen* | Fehler, die hier *entdeckt* werden |
|---|---|---|
| Bestellaufgabe / Systeme (ShopCloud, SubFlow, Skript) | Duplizierte Abo-Lieferungen (Skript-Neustarts, keine Idempotenz); Adressbeschädigung (Import-Encoding); nicht aufgelöste Bundles (fehlendes Mapping) | — fast keine |
| Pick & Pack | Einige Fehlkommissionierungen (ungeschulte Temporäre, ähnliche Beutel); Schäden (gehetztes Packen, falsche Kartons) | Fehlkommissionierungen *teilweise*; das Protokoll beginnt hier |
| Versand / Transporteur | Später Versand (Kapazitätsrückstand) | Schäden, einige Adressfehler |
| Kunde | — | **Alles andere**: falsche Artikel, Duplikate, verpasste Lieferungen — oft via Reklamation |
| Finanzen (Postfach) | Erstattungsrückstand (manuelle Bearbeitung ertrunken) | Duplikate und Unstimmigkeiten — Wochen später |

**Die Schlüsselerkenntnis:** Die Mehrheit der 1'088 Fehler im Dezember *entstehen weiter vorne im Daten- und Prozessdesign* (fehlendes Bundle-Mapping, nicht-idempotenter Import, ID-Fragmentierung), werden aber *weiter hinten entdeckt* — am Packtisch, durch den Transporteur oder durch den Kunden. Jeder Schritt, den die Entdeckung verzögert wird, vervielfacht die Kosten: Ein fehlendes Bundle-Mapping, das beim SKU-Go-Live bemerkt wird, kostet Minuten; wird es an Weihnachten vom Kunden bemerkt, kostet es einen Pick-Fehler, eine Reklamation, eine Erstattung, einen Support-Kontakt und Marge. Der Prozess hat keine frühen Fehlererkennungspunkte an den Schritten, wo die Fehler tatsächlich geboren werden. (Diese Trennung von Ursprung und Entdeckung ist genau das, wofür Ihre End-to-End-Karte *da ist* — eine abteilungsbezogene Sichtweise kann sie nicht aufzeigen, weshalb lokales Feuerlöschen immer wieder fehlschlug.)

## Aufgabe 2 — Angreifen, was wichtig ist

**Schritt 1: Ranking (Pareto).** Sortierung von Exhibit C nach Anzahl:

| Rang | Kategorie | Anzahl | Anteil | Kumulativ |
|---|---|---:|---:|---:|
| 1 | Falscher Artikel oder Menge kommissioniert | 413 | 38 % | 38 % |
| 2 | Abo-Lieferung dupliziert oder verpasst | 294 | 27 % | **65 %** |
| 3 | Adress- oder Etikettenfehler | 185 | 17 % | 82 % |
| 4 | Transportschaden | 120 | 11 % | 93 % |
| 5 | Versand später als zugesagtes Datum | 76 | 7 % | 100 % |

Zwei Kategorien machen 65 % des Problems aus; drei machen 82 % aus. Die Ressourcen sind knapp und der Verwaltungsrat tagt im Januar — die Antwort auf die Frage "Was greifen wir an?" lautet also: **Ränge 1 und 2, mit Rang 3 als Begleiterscheinung** (er teilt eine Grundursache mit dem Importpfad). Ränge 4 und 5 sind grösstenteils *Symptome von Überlastung* und schrumpfen von selbst, sobald Kapazität und Fluss in Aufgabe 3 adressiert werden.

**Schritt 2: Grundursachen (Fishbone-Logik, belegt durch Fakten des Falls).**

*Fehlkommissionierungen (413 · 38 % aller Fehler · kumulativ 38 %):*
- **Methode:** kein dokumentierter Pick-Standard; Bundle-Auflösung von Hand von einem einlaminierten Blatt, gedruckt im Oktober — die Dezember-Geschenkbox wurde nie hinzugefügt; keine Go-Live-Checkliste, die ein Mapping erzwingt, bevor ein neuer Webshop-SKU verkauft wird.
- **Menschen:** acht temporäre Mitarbeitende, *ohne irgendetwas Schriftliches, um sie danach zu trainieren* — das Wissen lebt in den Köpfen der erfahrenen Packer.
- **System:** Der Webshop verkauft Bundles; das ERP kennt nur einzelne Artikel — der Übersetzungsschritt ist strukturell manuell.
- **Umwelt:** Überstunden, Samstage, Platzmangel — fehlerfreundliche Bedingungen.
→ Grundursache in einem Satz: **Eine undokumentierte, manuell überbrückte Lücke in den Produktdaten, unter Spitzenlast durch ungeschultes Personal betrieben.** Die Temporären sind der *Auslöser*, nicht die Ursache.

*Duplizierte/verpasste Abo-Lieferungen (294 · 27 % · kumulativ 65 %):*
- **System:** Das nächtliche Import-Skript ist nicht idempotent — es weiss nicht, was es bereits importiert hat; ein Neustart nach einem Fehlschlag erstellt die Bestellungen des Tages neu.
- **Methode:** "Wir merken es, wenn die Zahlen komisch aussehen, dann lassen wir es nochmals laufen" — eine informelle Praxis, kein kontrolliertes Verfahren; kein Import-Monitoring oder Alerting.
- **Daten:** Drei inkompatible Kunden-ID-Schemata führen dazu, dass ein Duplikat nicht einmal schnell *triagiert* werden kann — niemand kann eine duplizierte Bestellung von einer legitimen zweiten Lieferung unterscheiden.
→ Grundursache: **Eine anfällige Integration, die blind betrieben wird, ohne Dedup-Schlüssel und ohne Monitoring.**

*Adress-/Etikettenfehler (185 · 17 % · kumulativ 82 %):* beschädigte Zeichen aus dem Importpfad plus manuelles Neu-Abtippen — dieselbe Import-Ursache wie oben; die Fixes gehören zusammen.

**Schritt 3: Gegenmassnahmen — und der Standard, der jeden Fix fixiert hält.** Ein Fix ohne Standard verfällt; diese Spalte ist der Unterschied zwischen Feuerlöschen und Verbesserung:

| Gegenmassnahme (was sich jetzt ändert) | Der Standard (was es repariert hält) | Owner |
|---|---|---|
| Aktuelles, vollständiges Bundle→Artikel-Mapping im System, nicht auf Papier; Dezember-Geschenkbox sofort gemappt | **New-SKU Go-Live-Checkliste:** Kein Webshop-SKU wird verkauft, bevor sein ERP-Mapping existiert und verifiziert ist — ein obligatorisches Gate, keine Gewohnheit | Sanders (Shop) + Baumann (ERP Artikel) |
| Dokumentierter Pick & Pack-Standard (Fotos, Pick-Reihenfolge, Kartonwahl), genutzt, um die Temporären *diese Woche* zu trainieren | SOP mit Owner und Revisionsdatum; jeder neue Mitarbeitende wird vor der ersten Schicht danach trainiert; Standard wird aktualisiert, wenn sich das Sortiment ändert | Baumann |
| Skript *idempotent* gemacht — im Klartext: Es zweimal laufen zu lassen, kann dieselbe Bestellung nicht mehr zweimal anlegen, da es vor dem Schreiben die ShopCloud-Bestellreferenz prüft; fehlgeschlagene Importe alarmieren die IT, anstatt stillschweigend neu gestartet zu werden | **Import-Monitoring-Standard:** täglicher automatischer Import-Bericht (erwartete / importierte / abgelehnte Zeilen); Neustarts nur gemäss dokumentiertem Vorgehen | IT Lead, gesponsert von Keller |
| Einmalige Dedup-Bereinigung der ERP-Bestellhistorie; Erstattungsrückstand mit einer temporären Taskforce abgearbeitet | Wöchentlicher Erstattungs-Warteschlangen-Bericht (Anzahl, Wert, ältester Fall) auf der Dienstags-Seite — die Schlange wird sichtbar, bevor sie zum Rückstand wird | Furrer |

Beachten Sie, was *nicht* auf dieser Liste steht: Das ERP ersetzen, eine Integrationsplattform kaufen, ein Data-Team einstellen. Das mag später kommen — aber jede oben genannte Massnahme ist in Wochen erreichbar, mit dem aktuellen Personal, und jede beseitigt eine *Ursache*, kein Symptom.

## Aufgabe 3 — Das Versprechen schützen

**Einordnung für den Verwaltungsrat:** Die dritte Klausel des Strategie-Statements ist verletzt (OTIF 93.1 % vs. historische 96.5 %), und diese Verletzung hat einen Mechanismus, keinen Bösewicht: Die D2C-Nachfrage (~762 Bestellungen/Tag im Dezember) überstieg die nominellen 600/Tag der Beutellinie, und der Überlauf — Überstunden, Temporäre, Paketbereitstellung in der Grosshandelsladezone — belastete den Grosshandelsbetrieb, den Klausel 3 schützt. **Der Engpass ist die Abpack-/Versandstufe — konkret: Eine für 600 Bestellungen pro Tag gebaute Beutellinie, die 762 erhält.** Die 162 täglichen Bestellungen, die sie nicht schlucken konnte, verschwanden nicht; sie verwandelten sich in Überstunden, Samstagsschichten, acht ungeschulte Temporäre und Paket-Paletten, die in der Grosshandelsladezone abgestellt wurden — bis in Woche 50 ein Top-10-OCS-LKW vier Stunden zu spät losfuhr, weil Pakete dort standen, wo Paletten hingehörten. Das ist der langsamste Schritt, der das Tempo für das gesamte Unternehmen vorgibt, einschliesslich des Teils, den er nie berühren sollte — im Dezember geschah dies *aus Versehen*. Der Vorschlag an den Verwaltungsrat: Denselben Engpass *absichtlich* steuern — explizit entscheiden, was wartet, wenn die Kapazität aufgebraucht ist (Pakete), und was niemals wartet (Grosshandels-LKWs).

**Drei Optionen (Keller hat um Optionen gebeten):**

- **Option A — Nachfrage drosseln.** *Was:* Werbung deckeln, bis der Fluss repariert ist. *Warum sie existiert:* Sie ist der einzige Hebel, der innerhalb von Tagen wirkt, und Klausel 3 wird genau jetzt verletzt. *Erwarteter Effekt, in Zahlen:* Eine Kürzung der Ausgaben von CHF 138k zurück auf 95k bedeutet ~1'500 neue Kunden weniger pro Monat (bei CAC 29: 4'760 → 3'280) — rund 70 Bestellungen pro Tag weniger. Angesichts eines Überlaufs von 162 pro Tag ist das eine Entlastung, keine Lösung — genau deshalb ist es **das vorab vereinbarte Notventil, nicht der Plan.** Der Januar ist die Zeit, in der das Ventil am billigsten ist: Die Nachfrage fällt von 16'000 von selbst auf ~14'200 Bestellungen.
- **Option B — Fluss reparieren und Grosshandel entkoppeln (empfohlener Kern).** *Was:* vier Massnahmen — Paketbereitstellung von der Grosshandelsladezone trennen; die zweite Schicht mit SOP-geschultem Personal formalisieren statt Ad-hoc-Überstunden; alle Gegenmassnahmen aus Aufgabe 2 umsetzen; und eine schriftliche Prioritätsregel: *Pakete warten, Grosshandels-LKWs nicht — der 7:00-LKW lädt zuerst.* *Warum:* Der Schaden im Dezember hatte zwei Mechanismen — Defekte und die Kollision mit dem Grosshandel — und beide sind innerhalb von Wochen, mit den aktuellen Leuten, fast ohne Kapitaleinsatz behebbar. *Erwarteter Effekt, in Zahlen:* Die Trennung der Bereitstellung macht die Vorfälle aus Woche 50 und 51 von vornherein unmöglich, was die OTIF sofort schützt; die Fehler-Gegenmassnahmen senken die Rate von 6.8 % in Richtung ~4 % — beim Dezembervolumen ~450 fehlerhafte Bestellungen pro Monat weniger, und da jeder Defekt Picking, Packing, Erstattung und Beantwortung verbraucht, ist **weniger Fehler gleich gewonnene Kapazität**. *Eine konkrete Kette:* Das Mapping der Dezember-Geschenkbox ist ein Nachmittag Arbeit — es beendet die manuelle Auflösung vom veralteten einlaminierten Blatt und bringt damit die grösste einzelne Fehlerquelle auf dem Shopfloor zum Einsturz (413 Fehlkommissionierungen, 38 % des Ganzen).
- **Option C — Strukturelle Kapazität.** *Was:* Eine zweite Konsumenten-Abpacklinie oder ein Co-Packer für die Spitzen. *Warum sie auf dem Tisch liegen muss:* Option B stellt das heutige Versprechen wieder her, aber sie wird den nächsten Dezember nicht überleben — auf dem Pfad der Strategie sind das ~32'000 Bestellungen im Monat, ~1'520 am Tag, und eine halbautomatische Linie stösst selbst bei zwei vollen Schichten bei 1'200 an ihr Limit. Die Decke selbst muss verschoben werden. *Warum nicht im Januar entscheiden:* Es ist eine Kapital-/Partnerentscheidung, die Belege braucht — Spitzenprognose, eine stabile Fehlerrate, Kosten pro Bestellung —, welche die im letzten Sommer aufgebaute Messdisziplin nun produzieren kann. *Deshalb:* Mit Daten vorbereiten und als **Entscheidungsgate für Q2**, skaliert gegen den Q4-Forecast, dem Verwaltungsrat vorlegen.

**Wer kooperieren muss, und was jeder davon hat:**

| Person | Benötigter Beitrag | Ihr Einsatz |
|---|---|---|
| Baumann (COO) | SOPs, Training, Schichtplan, Staging-Trennung | Entlastung für seinen Shopfloor, ein glaubwürdiger Headcount-/Linien-Case für Option C, ein Ende davon, das Gesicht der Krise zu sein |
| Winter (Sales) | Die OTIF-Schutzregel mit uns definieren; kurzes wöchentliches Check-in | Klausel 3 strukturell durchgesetzt, wöchentliche OTIF-Transparenz, vereinbartes Eskalationsrecht, falls es wieder abrutscht — sie wird zum *Guardian* der Regel, die sie gefordert hat |
| Sanders (Digital) | Übernahme der Go-Live-Checkliste; shop-seitige Mapping-Disziplin | Ihr Team ertrinkt nicht länger in Reklamationen und kehrt zur Roadmap zurück |
| Petrov (Marketing) | Den vorab vereinbarten Drossel-Trigger (Option A) als Versicherung akzeptieren | Der Wachstumspfad bleibt offen; keine willkürlichen Budgetkürzungen |
| Keller (CFO) | Sponsorship, IT-Priorität, Narrativ für den Verwaltungsrat | Optionen mit einem Mechanismus, einem Zeitplan und einer messbaren Austrittsbedingung |

(Sie selbst halten keinen dieser Hebel — der Mandatsbrief war eindeutig. Die Tabelle *ist* der Plan: Jede Massnahme wird von der Person verantwortet, die die Linienbefugnis dafür hat; Ihre Rolle ist Architektur, Beweisführung und die wöchentliche Feedbackschleife.)

**Überprüfung — die Sechs-Wochen-Schleife (VR: Mitte Januar; Checkpoint: Ende Februar):**
- **Wöchentlich:** Grosshandel OTIF (Zielpfad zurück in Richtung ≥96 %); tägliche D2C-Fehlerrate an der Abpacklinie ausgehängt (der Shopfloor sieht seine eigene Zahl); Erstattungs-Warteschlange Anzahl/Wert/Ältester.
- **Checkpoint-Definition von Erfolg (Ende Feb):** OTIF ≥96 % und haltend; D2C-Fehlerrate unter 4.5 % und — genauso wichtig — *stabil von Woche zu Woche*, nicht nur tiefer (ein 4%-Durchschnitt, der täglich zwischen 2 % und 7 % schwankt, ist ein anderes, weniger vertrauenswürdiges Tier als eine 4 %, die zwischen 3.5 % und 4.5 % bleibt); Erstattungsrückstand unter zwei Wochen Eingang.
- **Vorab vereinbarte Konsequenz:** Wenn OTIF beim Checkpoint nicht ≥96 % ist, greift Option A automatisch — Werbung wird gedrosselt, bis sie es ist. Die Konsequenz *vor* den sechs Wochen zu vereinbaren, macht das Versprechen an den Verwaltungsrat glaubwürdig.

---

## Häufige Fallstricke, die wir beobachtet haben (und warum sie wichtig sind)

1. **Die Lösung am Entdeckungspunkt ansetzen.** "Mehr Qualitätskontrollen beim Packen" behandelt den Ort, an dem Fehler *auftauchen*, nicht, wo sie *geboren* werden — es erhöht die Kosten und fängt die 413 Fehlkommissionierungen ab, nachdem die Mapping-Lücke sie bereits erschaffen hat. Weniger inspizieren, mehr verhindern.
2. **Der Sprung zum grossen System-Fix.** "Das ERP ersetzen / eine Integrationsplattform kaufen" mag irgendwann richtig sein, aber es ist eine 12-Monats-Antwort auf eine 6-Wochen-Frage — und ohne Prozessstandards automatisiert ein neues System lediglich das alte Chaos.
3. **Die Lösung ohne den Standard.** Das Aktualisieren des einlaminierten Blattes repariert den Dezember; die Go-Live-Checkliste repariert jeden Dezember danach. Wenn Ihre Massnahmenliste keine Spalte "und so bleibt es repariert" hatte, kehren die Fehler mit der nächsten neuen SKU zurück.
4. **Vorschlagen mit einer Autorität, die Sie nicht haben.** Pläne, die als Anweisungen an Baumann und Winter geschrieben sind, ignorieren die zentrale Einschränkung des Mandats. Die stärksten Antworten machten jeden Eigentümer der Massnahme zum *Linienverantwortlichen* und machten Kooperation individuell rational.
5. **Versprechen ohne Konsequenz.** "OTIF wird sich erholen" ist Hoffnung; "OTIF ≥96 % bis Ende Februar oder die Drosselung greift" ist ein Plan. Verwaltungsräte finanzieren Letzteres.
6. **Die Wechselwirkung zwischen Fehlerrate und Kapazität ignorieren.** Rework *ist* Kapazitätsverlust: Bei 6.8 % und Dezembervolumen wurde Picking, Packing, Erstattung und Beantwortung für etwa 1'100 Bestellungen verschwendet, um nichts zu produzieren. Qualität und Durchsatz sind hier dasselbe Projekt.
