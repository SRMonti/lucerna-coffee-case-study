# MUSTERLÖSUNG — Fall Phase 3b (Bonus)
# Lucerna Coffee AG: "Sechzehn Wochen"

*Wird nach der Bonusübung verteilt. Eine starke Antwort, nicht die einzig vertretbare — aber der von Winter geforderte Satz hat im Kern eine einzige ehrliche Version.*

---

## Der eine Satz

> **"Sie rutscht nicht ab: Die 95.8 % im April gegenüber den 96.1 % im Februar liegen weit innerhalb der normalen wöchentlichen Schwankung Ihres Prozesses — das Band liegt grob zwischen 93.8 % und 98.1 %, und eine gewöhnliche Woche bewegt sich mehr als die fraglichen 0.3 Punkte —, und die einzigen Wochen ausserhalb dieses Bandes sind die ersten im Januar, was schlichtweg Ihre Erholung ist, die hier sichtbar wird."**

Das ist die ganze Antwort. Alles Nachfolgende ist die Begründung, um die sie nicht gebeten hat, die sie aber für ihre Unterlagen verdient.

## Die Arithmetik dahinter

**Zuerst die Aggregation** — ihre sechzehn Wochen, auf Monate hochgerollt (jede Woche im Monat ihres Donnerstags gezählt), reproduzieren exakt die zwei Zahlen, um die sich der Streit drehte:

| Monat | Nach Lieferungen gewichtete OTIF |
|---|---:|
| Januar (ab dem 12. — dem Start des Programms) | 94.71 % |
| **Februar** | **96.13 %** |
| März | 96.00 % |
| **April** | **95.82 %** |

**Der Yardstick (Massstab)** — gebildet aus dem stabilen Plateau (alle Wochen ab dem 2. Februar, *unter bewusstem Ausschluss* des Januars): Mittelwert ≈ **96.0 %**, wöchentliche Standardabweichung ≈ **0.73 Prozentpunkte**, Band = Mittelwert ± 3σ ≈ **[93.8 %, 98.1 %]**.

**Das Urteil, Woche für Woche:** Jede Woche von Februar bis April liegt innerhalb des Bandes — einschliesslich der schwächsten Aprilwoche (94.85 %, die Woche des 13.). Die drei Zehntel, welche die monatlichen Mittelwerte trennen, sind weniger als die *Hälfte der Bewegung einer gewöhnlichen Woche*. Wer das als Verschlechterungssignal bezeichnet, liest Kaffeesatz. Die einzigen Punkte im gesamten Datensatz, die ausserhalb des Bandes liegen, sind die ersten Januarwochen (Min. 93.64 %) — **unterhalb** des Bandes, was kein Defekt in den Daten ist, sondern das Januarprogramm, das sich aus dem Dezemberloch herauskämpft. Die Verbesserung, für die alle gearbeitet haben, ist wörtlich als drei aufsteigende Punkte sichtbar.

In menschlichen Dimensionen ausgedrückt: Sechzehn Mal auf der Waage gestanden, und die Frage ist, ob 0.3 kg zwischen zwei monatlichen Durchschnittswerten irgendetwas bedeuten, wenn sich einzelne Messungen routinemässig um 0.7 kg unterscheiden. Tun sie nicht — und jetzt ist das *bewiesen*, nicht nur behauptet.

## Was Sie ihr sonst noch sagen sollten (die Antwort über den Satz hinaus)

1. **Die Erholung ist auf dem Chart.** Der Anstieg vom 12. → 26. Januar geht von 93.6 → 95.3 → ins Band hinein und bleibt dort. Winter hat monatelang Versprechungen gehört; dies ist das erste Artefakt, das zeigt, wie das Programm *Woche für Woche funktioniert*. Sagen Sie ihr das — sie hat sich den Chart verdient, und die Anerkennung der Person zu geben, welche die Daten gepflegt hat, ist die Art und Weise, wie man die nächste datenpflegende Person rekrutiert.
2. **Vereinbaren Sie die Regel für die Zukunft, solange niemand alarmiert ist.** Das Band verwandelt ihren wöchentlichen Bericht von einer Tabelle in ein Alarmsystem, aber nur, wenn der Auslöser in ruhigen Zeiten vereinbart wird: *Eine einzelne Woche unter ~93.8 %, oder mehrere aufeinanderfolgende Wochen, die unter den Mittelwert abdriften, bedeuten, dass wir die Kunden anrufen, bevor die Kunden uns anrufen.* Das ist dieselbe Logik der vorab vereinbarten Konsequenz wie beim Drossel-Trigger im Januar — Winter, von allen Menschen, wird das erkennen und respektieren.
3. **Lassen Sie es ihrs sein.** Die Kennzahl, die Datei, die Wachsamkeit — sie gehörten Winter, bevor irgendjemand eine Sandbox baute. Die Methode ist das Einzige, was neu ist. Der Bericht sollte weiterhin ihren Namen tragen.

---

## Die Six Sigma-Linse (Deep Dive)

*Die Bonusdaten sind auch das beste Labor des Tages für die Methode hinter dem Yardstick. Alles Folgende nutzt den vollständigen wöchentlichen Datensatz — dreizehn Plateau-Punkte, nicht zwei Monatsmittel.*

### Zuerst: Zwei verschiedene σ entwirren

Derselbe griechische Buchstabe erledigt zwei Jobs, und deren Verwechslung ist der häufigste Six Sigma-Fehler in der Praxis. **Das Band-σ ist die Stimme des Prozesses (Voice of the Process):** Wie sehr der Prozess von sich aus atmet (Winters Wochen: 0.73 Prozentpunkte). **Der Sigma-*Level* ist die Stimme des Kunden (Voice of the Customer):** Wie weit der Prozess-Mittelwert von der *Spezifikation* entfernt liegt — dem nach aussen gegebenen Versprechen (hier: die im B2B-Umfeld übliche Erwartung von ≥95 %). Das Band sagt Ihnen, ob sich der Prozess *verändert* hat; der Sigma-Level sagt Ihnen, ob er *gut genug* ist. Ein Prozess kann perfekt stabil und bei Weitem nicht gut genug sein — Stabilität ist eine Aussage über Konsistenz, nicht über Qualität.

### Warum der volle Datensatz den Monats-Rollup schlägt

Die Aggregation der dreizehn Plateau-Wochen zu drei Monatsmittelwerten richtet gleich zweifach Schaden an: Die Durchschnittsbildung lässt die sichtbare Variation schrumpfen (wöchentliches σ 0.73 pp → Monatsmittel-σ ≈ 0.35 pp), und sie kollabiert die Stichprobe von dreizehn Beobachtungen auf drei. Winters anfänglicher Zwei-Punkte-Streit war dieser Schaden auf die Spitze getrieben. Regel: Schätzen Sie die Variation immer anhand der feinstmöglichen ehrlichen Körnung (Grain), die Sie haben.

### Hängt das Urteil von der Breite des Bandes ab? (k = 2, 3, 4, 6)

![Winters sechzehn Wochen unter verschachtelten Massstäben bei ±2σ, ±3σ, ±4σ: April innerhalb jedes Bandes, auch des engsten; Januar unterhalb der schmalen Bänder sichtbar, aber "normal" bei ±4σ.](otif_sigma_bands.svg)

| Band | Spanne | Schwächste Aprilwoche (94.85) | Januar-Erholung (Min. 93.64) |
|---|---|---|---|
| Mittelwert ± 2σ | [94.52, 97.42] | innerhalb | **unterhalb — erkannt** |
| Mittelwert ± 3σ | [93.79, 98.15] | innerhalb | **unterhalb — erkannt** |
| Mittelwert ± 4σ | [93.06, 98.87] | innerhalb | innerhalb — *unsichtbar* |
| Mittelwert ± 6σ | [91.61, 100] | innerhalb | innerhalb — *unsichtbar* |

Zwei Lektionen. **Das Urteil ist bedingungslos robust:** Der April liegt selbst innerhalb des *engsten* vertretbaren Bandes — keine Wahl von k rettet die Lesart "es rutscht ab". **Aber k ist eine echte Entscheidung, keine Formalität:** Wenn Sie das Band verbreitern, verschwinden Fehlalarme — *und damit auch Ihre Fähigkeit, echte Ereignisse zu sehen*: Bei ±4σ wird die echte Januar-Erholung als "nichts passiert" gelesen. Das klassische ±3σ ist die verhandelte Mitte: grob ein Fehlalarm pro 370 in-control-Beobachtungen, während echte Verschiebungen von praktischer Grösse weiterhin sichtbar werden. k zu wählen bedeutet zu wählen, welchen Fehler man lieber machen möchte.

### Ehrlichkeit bei kleinen Stichproben (Student-t-Verteilung)

Dreizehn Punkte machen σ selbst zu einer Schätzung. Das Band der Normalverteilung geht stillschweigend davon aus, dass σ *bekannt* ist; die Student-t-Verteilung verlangt den ehrlichen Aufpreis für die Schätzung aus wenigen Daten — dickere Enden (Tails), breiteres Band. Bei gleicher 99.73%iger Konfidenz beträgt das t-basierte Vorhersageband für eine einzelne zukünftige Woche **± 2.95 pp → [93.0, 98.9]**. April: immer noch drinnen. So sieht eine robuste Schlussfolgerung aus — sie überlebt es, wenn ihre eigenen Annahmen in Frage gestellt werden.

### Von "Ist es stabil?" zu "Wie gut ist es?" — die Treppe

![Die Sigma-Treppe bei Lucernas Volumen: 32 gescheiterte Lieferungen pro Woche bei 3σ, 19 heute, 3 bei 4σ, eine pro neun Wochen bei 5σ, eine alle zwölf Jahre bei 6σ.](sigma_staircase.svg)

Lucernas Plateau läuft bei ~96 % OTIF — einer Fehlerrate von 4 %, also **40'000 Defects per Million Opportunities (DPMO)**, was die Industriekonvention (langfristiger 1.5σ-Shift) grob als einen **3.25σ-Prozess** bezeichnet. Bei Winters ~483 Lieferungen pro Woche liest sich die Treppe in Lieferungen, denen ein Kunde nie nachjagen musste, folgendermassen:

- 3σ (93.3 % Yield): **32 Ausfälle pro Woche**
- heute, ≈3.25σ (96.0 %): **19 pro Woche**
- 4σ (99.38 %): **3 pro Woche**
- 5σ (99.977 %): **einer alle neun Wochen**
- 6σ (99.99966 %): **einer alle zwölf Jahre**

Beachten Sie, was die Yields (Gut-Raten) flüstern: Der Schritt von 93 % zu 96 % und der Schritt von 96 % zu 99.4 % sind der *gleich grosse Schritt* auf dieser Leiter — und jeder folgende Schritt beseitigt ~90 %+ der *verbleibenden* Fehler. Der Weg von 4σ zu 6σ eliminiert 99.945 % von dem, was 4σ noch durchlässt. Die letzten Dezimalstellen sind die teuren; dort leben aber auch die guten Rufnummern.

### Der Mindset-Wechsel (warum dies die Sichtweise auf Daten verändert)

Spulen Sie das Band vor: Bei 6σ würde Winters wöchentliche Datei für Jahre am Stück **100.00 %** anzeigen. Der wöchentliche Prozentsatz — genau die Zahl, um die sich diese ganze Übung stritt — würde als Kennzahl sterben: Eine Spalte mit identischen Werten trägt keine Information in sich. Auf diesem Fähigkeitsniveau (Capability) hören Sie auf, Quoten zu charten, und beginnen, jeden Fehler als ein *Ereignis* mit eigener Untersuchung zu behandeln — das Regime der Luftfahrt, nicht der Wetterberichte. Das ist die tiefste Lektion in der Datei: **Das Messen selbst muss mit dem Prozess reifen.** Die Frage des Controllers entwickelt sich von "Wie lautet die Zahl?" (Phase 1) über "Ist die Zahl real?" (Phase 2) und "Ist der Prozess stabil?" (Phase 3) hin zu — eines Tages — "Was ist die Geschichte dieses einen Fehlers?". Datenreife verändert die Fragen, nicht nur die Antworten.

---

## Mini-Fallstricke (vier — die ersten drei sind passiert, der vierte lauert noch)

1. **Der Satz ohne das Band.** "Es ist Rauschen" ist eine Meinung; "es liegt innerhalb von 93.8–98.1, und hier sehen Sie, wie dieses Band aufgebaut wurde" ist eine Erkenntnis. Winter hat einer Person eine Frage gestellt, die sie jedem hätte stellen können — das Band ist der Grund, warum *diese* Antwort die Diskussion beendet.
2. **Den Massstab mit dem Januar darin bauen.** Die Erholungswochen sind echte Daten, aber das falsche Material für den Yardstick — sie beschreiben einen Prozess, der sich *noch verändert*. Bezieht man sie ein, weitet sich das Band so weit, dass nichts mehr als abnormal erscheinen könnte: Ein Massstab, der aus einer Störung heraus gebaut wurde, kann keine Störung mehr erkennen. Ruhige Phase rein, Urteil raus.
3. **Panik bei 94.85 %.** Die schwächste Aprilwoche liegt einen vollen Punkt innerhalb des Bandes. Sie als Warnsignal zu kennzeichnen ("Aber eine Woche ist eingebrochen!"), wiederholt den ursprünglichen Fehler auf wöchentlicher Auflösung — die gesamte Lektion besteht darin, dass Punkte *innerhalb* des Bandes das Atmen des Prozesses darstellen, auf jeder Zoomstufe.
4. **Die Linie des Kunden mit dem Band des Prozesses verwechseln.** Die Erwartung von ≥95 % ist eine *Spezifikation* — sie zu unterschreiten bricht ein Versprechen gegenüber dem Kunden, ganz gleich, was die Statistik sagt. Das Band ist die *Stimme des Prozesses* — es zu überschreiten bedeutet, dass sich etwas verändert hat, ganz gleich, ob die Kunden es bemerkt haben oder nicht. Eine Woche bei 94.9 % liegt innerhalb des Bandes, aber unterhalb der Spezifikation: statistisch unauffällig, kommerziell real. Managen Sie beide Linien; lassen Sie niemals zu, dass die eine sich als die andere ausgibt.
