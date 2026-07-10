# MUSTERLÖSUNG — Fall Phase 3
# Lucerna Coffee AG: "Was tatsächlich da ist"

*Wird nach der Phase-3-Diskussion und dem Theorieblock verteilt. Dies ist **eine starke Antwort, nicht die einzig vertretbare** — Ihre Queries können im Stil abweichen und dennoch richtig sein. Jede Zahl unten stammt aus den Sandbox-Daten selbst; die "Canonical Solution"-Batterien der Analyseumgebung enthalten die genauen Abfragen.*

---

## Aufgabe 1 — Endlich eine einzige Zahl

Vor zehn Monaten waren dies zehn Bestellungen auf einem Bildschirm: acht versendet, einmal Karte abgelehnt, ein Test. Hier ist das gleiche Bild vollständig, in Franken — die komplette Brücke vom Juni des Marketings zum Juni der Finanzen, mit **keinem unerklärten Rest**:

| # | Schritt | CHF |
|---|---|---:|
| 1 | Brutto — jeder Bestell-Datensatz im Juni (die Frage des Marketings: *"Wie viel wurde bestellt?"*) | **179'863** |
| 2 | − nie bezahlt (Karte beim Checkout abgelehnt) | −18'207 |
| 3 | − vor Versand storniert | −6'425 |
| 4 | − eigene Testbestellungen des Teams | −1'653 |
| 5 | **= versendeter Bestellwert** (nach Bestelldatum) | **153'578** |
| 6 | + Erneuerungen abgerechnet, aber nie versendet (sie wurden *belastet*, daher ist die Geldseite um ~CHF 200 höher — Aufgabe 2 erklärt warum) | +200 |
| 7 | − im Juni bestelltes Geld, das im Juli abgerechnet wird (Timing out) | −27'774 |
| 8 | + im Mai bestelltes Geld, das im Juni abgerechnet wird (Timing in) | +24'518 |
| 9 | **= im Juni abgerechnete Belastungen** | **150'522** |
| 10 | − im Juni abgerechnete Erstattungen | −1'878 |
| 11 | − Chargebacks | −156 |
| 12 | **= NETTO ABGERECHNETER UMSATZ (die Frage der Finanzen: *"Wie viel Geld ist angekommen?"*)** | **148'488** |
| — | *Memo: PSP-Gebühren — in den Daten sichtbar, als Betriebsaufwand gebucht, **kein** Umsatzabzug* | *(3'732)* |

In dieser Tabelle stecken drei Lehren. **Erstens**, die beiden Abteilungen beantworteten unterschiedliche Fragen, und beide antworteten richtig — die Lücke von 18 % besteht aus den Zeilen 2–4 plus dem Timing, auf den Franken genau benannt. **Zweitens**, das Gebühren-Memo ist die klassische Falle: Mehrere Gruppen zogen die 3'732 ab und "fanden" eine schlechtere Zahl; gemäss der firmeneigenen Umsatzdefinition sind Gebühren Kosten, keine Umsatzminderung. **Drittens**, Zeile 6 ist Forensik im Miniaturformat: Die Geldspur ist um ~CHF 200 *dicker* als die Versandspur, weil eine Handvoll Abo-Erneuerungen belastet wurden, aber nie zu Bestellungen wurden — die Lücke zwischen zwei Systemen, sichtbar als rundungsrelevante Falte in einer Abstimmung. Kleine Zahlen können laute Beweise sein.

## Aufgabe 2 — Den Schmutz wiegen

Der Zensus, gezählt aus dem Export, zugeordnet zu den Dezember-Fehlern, die er verursachte:

| Datenfehler (gefunden & gezählt) | In den Daten | Entsprechende Dezember-Fehlerkategorie | Anzahl Dez |
|---|---:|---|---:|
| Nicht aufgelöste Bundle-Zeilen — eine Webshop-SKU dort, wo eine Artikelnummer hingehört | **2'670** Zeilen (davon 2'049 die Geschenkbox) | Falscher Artikel kommissioniert | 413 |
| Bestellungen, die das Skript zweimal schrieb — selbe Quellreferenz, zwei ERP-Bestellungen | **364** duplizierte Referenzen, geclustert auf **12 Daten** | Abo-Lieferung dupliziert/verpasst | 294 |
| Erneuerungen abgerechnet, aber nie versendet (Fehlerprotokoll, keine ERP-Bestellung) | **289** (104 im Dezember) | Abo-Lieferung dupliziert/verpasst | 294 |
| Verstümmelte Kundendatensätze (`Ã¤` wo `ä` hingehört) | **3'157** Zeilen — 9.1 % aller ERP-Kunden | Adress-/Etikettenfehler | 185 |
| Kunden, die kein System abgleichen kann — *naiver* E-Mail-Join | **1'241** ungematcht → **0** nach Normalisierung | *(blockiert die Triage von allem oben Genannten)* | — |

Die Behauptung aus Ihrer Aufgabe — *die Datenfehler und die physischen Fehler sind dieselben Fehler* — hält Zeile für Zeile stand: Jede Fehlerkategorie im Dezember lässt sich auf ein zählbares Artefakt zurückführen, das die ganze Zeit im Export lag.

Zwei Rankings sind wichtig, und sie unterscheiden sich. **Nach Anzahl** gewinnt der Zeichensalat (Mojibake). **Nach Business Impact** sieht die Reihenfolge anders aus: Die Bundle-Waisen fütterten die grösste einzelne Fehlerkategorie; die duplizierten/verpassten Erneuerungen verbrannten das Kundenvertrauen gleich doppelt (zwei Boxen, oder keine, während "das System vom Gegenteil ausging"); und die grösste Franken-Zahl von allen sitzt in einer Tabelle mit nur 51 Zeilen — den Agenturberichten, die **CHF 400'500** an Juni-Umsatz in einem Kanal beanspruchen, dessen tatsächlicher Netto-Wert bei 148'488 lag, eine **2.7-fache** Fiktion, welche die grösste diskretionäre Ausgabe des Unternehmens steuert. *Impact ist nicht gleich Zeilenanzahl.*

Und eine Meta-Lektion: Der Defekt der nicht-abgleichbaren Kunden produzierte keinen einzigen Dezember-Fehler direkt — es ist der Defekt, der alle anderen **undiagnostizierbar** machte. Zwei Jahre lang ersetzte Furrers privates Mapping-File (70 % Abdeckung, ~3 % falsch) das, was sich als eine einzige Query herausstellte: Kleinbuchstaben, trimmen, das `+alias` entfernen — und aus 1'241 ungematchten Kunden werden null. Manchmal heisst "Wir brauchen ein Datenintegrations-Projekt" eigentlich "Wir brauchen eine schriftliche Normalisierungsregel".

## Aufgabe 3 — Kellers Frage beantworten

**Die Methode in einem Satz:** Bauen Sie einen Massstab (Yardstick) aus einer ruhigen Phase und fragen Sie sich dann, ob spätere Tage in dessen Grenzen bleiben. Der Oktober — nach der Messdisziplin des Sommers, vor dem Q4-Sturm — wies eine durchschnittliche tägliche Fehlerrate von **3.79 %** auf; addiert man das Dreifache des tageweisen Wackelns vom Oktober, erhält man ein oberes Band von **11.78 %**. Jeder spätere Tag oberhalb dieser Linie ist kein "normales Atmen" mehr.

![Tägliche D2C-Bestell-Fehlerrate Okt–März vs. den Oktober-Massstab: ruhige Baseline, der Nov–Jan-Sturm mit 10 Tagen über dem Band (schlechteste 25.2 %, 23.2 %, 22.6 %, jeweils angrenzend an ein gepunktetes Datum mit Skript-Ausfall) und das Post-Fix-Fenster mit 0 von 32 Tagen darüber — tiefer und stabil.](stage3_yardstick_chart.svg)

*Abbildung: das Yardstick-Chart, direkt aus den Sandbox-Daten generiert (`stage3_yardstick_chart.svg`, Vektor — skaliert sauber in Slides und Druck). Blau: Oktober-Baseline mit Mittelwert (gestrichelt) und oberem Band (durchgezogen). Gepunktete Vertikalen: die Daten der doppelten Importausfälle aus Aufgabe 2 — beachten Sie, wie die roten "Out-of-Band"-Tage danebenliegen. Grün: das Post-Fix-Fenster.*

**Was der Yardstick zeigt:**
- **Der Sturm (Nov–Jan):** **10 von 62 Tagen** durchbrachen das Band — die schlimmsten drei erreichten **25.2 %, 23.2 % und 22.6 %**, und jeder dieser Tage liegt innerhalb weniger Tage eines Duplikat-Import-Datums aus Aufgabe 2. Die Prozesskarte und der Fehler-Zensus beschreiben *ein System*: Die Spikes sind die Skript-Ausfälle, nur in einer anderen Masseinheit.
- **Post-Fix (ab 15. Feb):** **0 von 32 Tagen** über dem Band, der Mittelwert sank auf **4.69 %**, und die Streuung von Tag zu Tag fiel auf rund ein Drittel zusammen (σ 6.65pp → 2.33pp). Tiefer *und* stabil — eine 4 %, die täglich zwischen 2 % und 7 % schwankt, ist ein anderes, weniger vertrauenswürdiges Tier als eine 4 %, die zwischen 3.5 % und 4.5 % bleibt; Lucerna hat jetzt Letzteres.

**Das Slide für das Juni-Gate des Verwaltungsrats** — vier Aussagen, jede ehrlich darüber, wie gut sie gesichert ist:

1. **Hat sich der Prozess verändert? Ja — bewiesen.** Durchschnittliche tägliche Fehlerrate 6.7 % (Sturm) → 4.7 % (Post-Fix); Variabilität auf ein Drittel gesunken.
2. **Ist er stabil? Ja — bewiesen.** Null von 32 Post-Fix-Tagen ausserhalb des Oktober-Massstabs, verglichen mit 10 von 62 während des Sturms.
3. **Rutscht OTIF ab (95.8 vs. 96.1)? Ehrlich gesagt: Aus zwei monatlichen Datenpunkten nicht beantwortbar — und genau das zu sagen, ist die Erkenntnis.** Kellers eigener Standard liess exakt diese Antwort zu. Der Mechanismus, um sie richtig zu beantworten, existiert bereits — Winters wöchentlicher Bericht, der seit Januar läuft; legen Sie diese Wochen durch denselben Yardstick. *(Das Bonus-Dokument tut genau das.)*
4. **Die Kapazitätsentscheidung? Der stabile ~4%-Prozess trägt das heutige Volumen — aber nicht den nächsten Dezember.** Auf dem Pfad der Strategie liegt diese Spitze bei ~1'520 Bestellungen/Tag, während die Kapazitätsgrenze im Zweischichtbetrieb bei 1'200 liegt. Empfehlung: Das Gate bewilligt strukturelle Kapazität (Option C aus Doc 3), nun dimensioniert nach Faktenlage — was dem Verwaltungsrat im Januar auch versprochen wurde.

Zwei Dinge, die wir wissen, eine Sache, die wir ehrlich gesagt noch nicht wissen (wobei der Fix benannt ist), und die Entscheidung, die bereits jetzt durch die bekannten Dinge gestützt wird.

---

## Häufige Fallstricke, die wir beobachtet haben (und warum sie wichtig sind)

1. **Ein grosser Durchschnitt.** Berechnet man einen einzigen Mittelwert über Oktober–März, werden der Sturm und die Erholung in einer Zahl (~5 %) begraben. Phasen zuerst, Statistiken zweitens — die *Geschichte* der Serie ist, dass sie drei Kapitel hat.
2. **Der falsche Nenner.** Teilt man Werktags-Fehler durch am Werktag *getätigte* Bestellungen, fällt die Wochenendnachfrage klammheimlich aus dem Nenner und bläht jede Tagesrate auf. Bestellungen, die am Samstag eingehen, werden am Montag versendet; das `workday_map`-Snippet existiert, weil diese Falle routinemässig Profis erwischt.
3. **Lehrbuch-Grenzen auf einen realen Prozess anwenden.** Grenzen gemäss der Binomial-Formel erklärten selbst die *ruhige* Periode für "out of control" — reale Prozesse weisen mehr tagesabhängigen Charakter auf, als das Münzwurf-Modell annimmt. Bauen Sie das Band auf dem tatsächlich beobachteten Verhalten des Prozesses auf (dem Oktober-Wackeln), nicht auf dem idealisierten Verhalten einer Formel.
4. **Ein OTIF-Urteil erzwingen.** Gruppen, die aus den zwei Monats-Datenpunkten "Rutscht ab" oder "Nur Rauschen" ablasen, haben beide geraten — mit Überzeugung. Die disziplinierte Antwort war die unbequeme; sie war auch, wie der Bonus zeigt, die richtige.
5. **Den Schmutz nach Zeilenanzahl bewerten.** 3'157 Zeilen Zeichensalat übertreffen 51 Agentur-Bericht-Zeilen; diese 51 Zeilen verzerrten eine Ausgabenentscheidung von CHF 95k pro Monat um den Faktor 2.7. Gewichten Sie Defekte nach den Entscheidungen, die sie korrumpieren, nicht nach den Zeilen, die sie belegen.
6. **Aufhören bei "Die Zahl ist gesunken".** Ein tieferes Niveau ohne Stabilität ist Glück. Die Stärke des Verwaltungsrat-Slides liegt im *Paar*: Tiefer UND stabil — das ist die Bedeutung von "unter Kontrolle", und es ist der Unterschied zwischen einem Trend, den Sie rapportieren, und einem Prozess, den Sie garantieren können.
