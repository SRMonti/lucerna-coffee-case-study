# Daten & Systeme — die Lucerna Coffee AG Sandbox

*Datenlandschaft & Exportdokumentation. Zeitraum: November Y-1 – März Y1 (17 Monate D2C-Betrieb). Stand April Y1 — der Export, den die BI-Sandbox der CFO erhielt.*

> "Ein Export pro Quellsystem, genau so, wie das System ihn produziert hat. Nichts wurde bereinigt, *damit wir endlich sehen können, was tatsächlich da ist.*" — A. Keller, CFO

Diese Seite zeigt das **beabsichtigte Design** der Systeme, welche die Sandbox füttern, und des Exports selbst: wie die Quellsysteme verbunden sind und wie die exportierten Tabellen in Beziehung stehen. Es ist die Referenzkarte für die Aufgaben — die beiden Diagramme unten sind gewöhnliches Mermaid, direkt von GitHub gerendert.

## Systemlandschaft und Datenflüsse (Stand April Y1)

Durchgezogene Boxen sind Quellsystem-Exporte; gestrichelte Boxen sind Personen / manuelle Kanäle. Jeder Pfeil ist eine dokumentierte Schnittstelle.

```mermaid
flowchart LR
  n_shopcloud["<b>ShopCloud</b><br/><i>Webshop-Plattform (SaaS)</i>"]:::system
  n_promera_erp["<b>proMERA-ERP</b><br/><i>ERP (on-premise)</i>"]:::system
  n_subflow_billing["<b>SubFlow-Billing</b><br/><i>Abo- / wiederkehrende Abrechnung (SaaS)</i>"]:::system
  n_packing_floor["Abpackstation"]:::actor
  n_paysettle["<b>PaySettle</b><br/><i>Payment Service Provider</i>"]:::system
  n_finance_mailbox["Finanz-Postfach"]:::actor
  n_agency_dashboards_3["Agentur-Dashboards (3)"]:::actor
  n_marketing["Marketing"]:::actor
  n_controlling["Controlling"]:::actor
  n_d_furrer_controlling["D. Furrer (Controlling)"]:::actor
  n_sales_b2b_p_winter["Sales B2B (P. Winter)"]:::actor

  n_shopcloud -->|"Nächtliches Import-Skript"| n_promera_erp
  n_subflow_billing -->|"Erneuerung → Bestell-Webhook"| n_shopcloud
  n_promera_erp -->|"Picklisten"| n_packing_floor
  n_shopcloud -->|"Web-Checkout-Zahlungen"| n_paysettle
  n_subflow_billing -->|"Wiederkehrende Abrechnungen"| n_paysettle
  n_paysettle -->|"Tägliche Abrechnungsdateien"| n_finance_mailbox
  n_agency_dashboards_3 -->|"Monatliche Performance-Berichte"| n_marketing
  n_packing_floor -->|"Abpack-Fehlerprotokoll"| n_controlling
  n_d_furrer_controlling -->|"Kunden-Mapping-Datei"| n_controlling
  n_sales_b2b_p_winter -->|"Wöchentlicher OTIF-Bericht (E-Mail)"| n_controlling

  classDef system fill:#eff4ff,stroke:#2563eb,stroke-width:1.5px,color:#1f2937;
  classDef actor fill:#fafafa,stroke:#52525b,stroke-width:1.3px,stroke-dasharray:4 3,color:#1f2937;
```

## ER-Modell des Sandbox-Exports (beabsichtigtes Design)

Jede Entität ist eine exportierte Tabelle; Attribute zeigen Typ und Schlüsselrolle. Durchgezogene Beziehungen (`--`) sind exportierte Schlüsselrelationen; gestrichelte Beziehungen (`..`) sind Referenzen per Konvention — Freitext- oder Best-Effort-Links (`~FK`), bei denen nicht garantiert ist, dass sie aufgelöst werden können.

```mermaid
erDiagram
  shopcloud_customers {
    VARCHAR customer_id PK
    VARCHAR email
    DATE created_at
    VARCHAR country
  }
  shopcloud_orders {
    VARCHAR sc_order_id PK
    VARCHAR customer_id FK
    TIMESTAMP order_ts
    VARCHAR order_channel
    VARCHAR status
    DOUBLE gross_amount_chf
  }
  shopcloud_order_items {
    VARCHAR sc_order_id PK,FK
    BIGINT line_no PK
    VARCHAR webshop_sku FK
    BIGINT qty
    DOUBLE unit_price_chf
  }
  webshop_skus {
    VARCHAR webshop_sku PK
    VARCHAR name
    BOOLEAN is_bundle
  }
  webshop_bundle_components {
    VARCHAR webshop_sku PK,FK
    VARCHAR art_no PK,FK
    BIGINT qty
  }
  subflow_customers {
    VARCHAR sf_customer_id PK
    VARCHAR email
    DATE created_at
  }
  subflow_subscriptions {
    VARCHAR sub_id PK
    VARCHAR sf_customer_id FK
    VARCHAR plan
    DOUBLE price_chf
    DATE start_date
    DATE cancelled_date
  }
  subflow_renewals {
    VARCHAR renewal_id PK
    VARCHAR sub_id FK
    DATE billing_ts
    DOUBLE amount_chf
    VARCHAR status
  }
  erp_articles {
    VARCHAR art_no PK
    VARCHAR name
    BIGINT pack_size_g
  }
  erp_customers {
    VARCHAR customer_no PK
    VARCHAR name
    VARCHAR street
    VARCHAR city
  }
  erp_orders {
    VARCHAR erp_order_no PK
    VARCHAR source_ref FK
    VARCHAR customer_no FK
    DATE order_date
    TIMESTAMP import_ts
  }
  erp_order_items {
    VARCHAR erp_order_no PK,FK
    BIGINT pos PK
    VARCHAR art_no FK
    BIGINT qty
  }
  paysettle_transactions {
    VARCHAR txn_id PK
    VARCHAR file_name
    TIMESTAMP txn_ts
    TIMESTAMP settle_date
    VARCHAR type
    DOUBLE amount_chf
    VARCHAR reference FK
  }
  agency_reports {
    VARCHAR month PK
    VARCHAR agency PK
    DOUBLE spend_chf
    BIGINT reported_conversions
    DOUBLE reported_attributed_revenue_chf
    VARCHAR attribution_basis
  }
  packing_error_log {
    VARCHAR error_id PK
    DATE error_date
    VARCHAR erp_order_no FK
    VARCHAR category
    VARCHAR detected_by
  }
  complaints {
    VARCHAR complaint_id PK
    DATE received_date
    VARCHAR sc_order_id FK
    VARCHAR channel
    VARCHAR category
  }
  manual_customer_map {
    VARCHAR sf_customer_id PK,FK
    VARCHAR customer_id FK
    VARCHAR customer_no FK
    VARCHAR confidence
  }
  winter_otif_weekly {
    DATE week_start PK
    BIGINT deliveries
    BIGINT otif_deliveries
    DOUBLE otif_pct
  }
  shopcloud_orders }o--|| shopcloud_customers : "customer_id"
  shopcloud_order_items }o--|| shopcloud_orders : "sc_order_id"
  shopcloud_order_items }o--|| webshop_skus : "webshop_sku"
  webshop_bundle_components }o--|| webshop_skus : "webshop_sku"
  webshop_bundle_components }o--|| erp_articles : "art_no"
  subflow_subscriptions }o--|| subflow_customers : "sf_customer_id"
  subflow_renewals }o--|| subflow_subscriptions : "sub_id"
  erp_orders }o--|| erp_customers : "customer_no"
  erp_orders }o..o| shopcloud_orders : "source_ref (~FK)"
  erp_order_items }o--|| erp_orders : "erp_order_no"
  erp_order_items }o--|| erp_articles : "art_no"
  paysettle_transactions }o..o| shopcloud_orders : "reference (~FK)"
  paysettle_transactions }o..o| subflow_renewals : "reference (~FK)"
  packing_error_log }o..o| erp_orders : "erp_order_no (~FK)"
  complaints }o..o| shopcloud_orders : "sc_order_id (~FK)"
  manual_customer_map }o--|| subflow_customers : "sf_customer_id"
  manual_customer_map }o..o| shopcloud_customers : "customer_id (~FK)"
  manual_customer_map }o..o| erp_customers : "customer_no (~FK)"
```

---

*Hinweis: E-Mail ist das einzige Kundenattribut, das ShopCloud, SubFlow-Billing und das ERP gemeinsam haben.*

## Tabellenkatalog

Achtzehn Tabellen — eine pro exportiertem Objekt, plus Winters per E-Mail gesendete OTIF-Serie (in einem eigenen Abschnitt unten markiert) — in der Reihenfolge des obigen ER-Modells. Die Zeilenanzahl entspricht der des Exports vom April Y1. Unter **Keys** markiert PK den Primärschlüssel, FK eine exportierte Schlüsselbeziehung und ~FK eine Referenz per Konvention — einen Freitext- oder Best-Effort-Link, bei dem nicht garantiert ist, dass er aufgelöst werden kann (die gestrichelten Beziehungen im Diagramm).

### shopcloud_customers

ShopClouds Kundenstamm-Export: jedes jemals registrierte Webshop-Konto, unabhängig davon, ob jemals bestellt wurde.

- **Körnung (Grain):** eine Zeile pro Webshop-Kundenkonto
- **Schlüssel:** PK `customer_id`; keine Fremdschlüssel
- **Zeilen:** 49'083

| Spalte | Typ | Hinweis |
|---|---|---|
| `customer_id` | VARCHAR | ShopCloud Kunden-ID (`CUST-#####`). |
| `email` | VARCHAR | Konto-E-Mail-Adresse, wie vom Kunden bei der Registrierung eingegeben. Das einzige Attribut, das mit den anderen Kundenstämmen geteilt wird; Schreibweisen variieren in der Praxis (Gross-/Kleinschreibung, überflüssige Leerzeichen, `+alias` Adressen), sodass E-Mail-Abgleiche über Systeme hinweg Best-Effort sind. |
| `created_at` | DATE | Datum der Kontoerstellung. |
| `country` | VARCHAR | Land des Kunden (D2C liefert nur CH). |

### shopcloud_orders

ShopClouds Bestellkopf-Export. Seit der Konsolidierung des Bestellmodells hält ShopCloud JEDE Bestellung: Web-Checkout-Bestellungen und die Bestellungen, die SubFlow-Billing für bezahlte Abo-Erneuerungen erstellt — `order_channel` unterscheidet sie.

- **Körnung (Grain):** eine Zeile pro Bestellung (alle Kanäle, alle Status)
- **Schlüssel:** PK `sc_order_id`; FK `customer_id` → `shopcloud_customers`
- **Zeilen:** 172'115

| Spalte | Typ | Hinweis |
|---|---|---|
| `sc_order_id` | VARCHAR | ShopCloud Bestell-ID (`SC-######`). |
| `customer_id` | VARCHAR | Bestellender Kunde (ShopCloud-Konto). |
| `order_ts` | TIMESTAMP | Bestellzeitstempel (als die Bestellung im Shop getätigt wurde). |
| `order_channel` | VARCHAR | `web` = Checkout-Bestellung · `subscription` = durch SubFlow-Billing für eine bezahlte Erneuerung erstellte Bestellung. |
| `status` | VARCHAR | `placed` = fürs Fulfillment bestätigt · `payment_failed` · `cancelled` · `test` (intern). Nur `placed`-Bestellungen gehen ins Fulfillment; die anderen Status bleiben im Export. |
| `gross_amount_chf` | DOUBLE | Brutto-Bestellwert in CHF zum Zeitpunkt der Bestellung — vor Erstattungen, und auch für nicht-versendete Status vorhanden. |

### shopcloud_order_items

Bestellpositionen, wie im Shop verkauft. Positionen tragen Webshop-SKUs — ein Bundle erscheint hier als EINE Zeile, während das ERP mit Komponentenartikeln arbeitet.

- **Körnung (Grain):** eine Zeile pro Bestellposition
- **Schlüssel:** PK `sc_order_id` + `line_no`; FK `sc_order_id` → `shopcloud_orders`; FK `webshop_sku` → `webshop_skus`
- **Zeilen:** 194'906

| Spalte | Typ | Hinweis |
|---|---|---|
| `sc_order_id` | VARCHAR | Bestellung, zu der diese Zeile gehört. |
| `line_no` | BIGINT | Positionsnummer innerhalb der Bestellung. |
| `webshop_sku` | VARCHAR | Webshop-SKU wie verkauft (Produkte und Bundles). |
| `qty` | BIGINT | Bestellte Menge. |
| `unit_price_chf` | DOUBLE | Stückpreis in CHF, wie im Shop berechnet. |

### webshop_skus

Der Verkaufskatalog des Shops. Bundles sind Marketingartikel, die physisch aus ERP-Artikeln bestehen.

- **Körnung (Grain):** eine Zeile pro Webshop-SKU
- **Schlüssel:** PK `webshop_sku`; keine Fremdschlüssel
- **Zeilen:** 18

| Spalte | Typ | Hinweis |
|---|---|---|
| `webshop_sku` | VARCHAR | Webshop SKU-Code (`WS-…`). |
| `name` | VARCHAR | Produktname, wie er im Shop angezeigt wird. |
| `is_bundle` | BOOLEAN | `true` = Bundle/Set, das fürs Fulfillment in ERP-Artikel aufgelöst werden muss. |

### webshop_bundle_components

Die Übersetzungstabelle, die der nächtliche Import verwendet, um Bundles in ERP-Artikelzeilen aufzulösen. Wird manuell gepflegt; Komponentenzeilen existieren nur dort, wo sie eingerichtet wurden, als ein Bundle live ging, und die Liste hing in der Vergangenheit den Bundle-Launches hinterher — Lücken waren möglich, bevor die Go-Live-Checkliste für neue SKUs in Kraft trat (gültig ab 1. Februar Y1, Teil des Stabilisierungsprogramms vom Januar Y1). Ein Bundle ohne Komponentenzeilen hier kann beim Import nicht übersetzt werden.

- **Körnung (Grain):** eine Zeile pro (Bundle, Komponentenartikel)
- **Schlüssel:** PK `webshop_sku` + `art_no`; FK `webshop_sku` → `webshop_skus`; FK `art_no` → `erp_articles`
- **Zeilen:** 11

| Spalte | Typ | Hinweis |
|---|---|---|
| `webshop_sku` | VARCHAR | Bundle-SKU im Webshop. |
| `art_no` | VARCHAR | ERP-Artikel, der Teil des Bundles ist. |
| `qty` | BIGINT | Komponentenmenge pro ein Bundle. |

### subflow_customers

Der eigene Kundenstamm von SubFlow-Billing — es gibt keinen gemeinsamen Schlüssel mit ShopCloud oder dem ERP; E-Mail ist das einzige gemeinsame Attribut.

- **Körnung (Grain):** eine Zeile pro SubFlow-Kunde
- **Schlüssel:** PK `sf_customer_id`; keine Fremdschlüssel
- **Zeilen:** 16'141

| Spalte | Typ | Hinweis |
|---|---|---|
| `sf_customer_id` | VARCHAR | SubFlow Kunden-ID (`SF-#####`). |
| `email` | VARCHAR | Kunden-E-Mail-Adresse wie in SubFlow registriert — unterliegt denselben Schreibvariationen wie jede manuell eingegebene Adresse. |
| `created_at` | DATE | Datum, an dem der SubFlow-Kundendatensatz erstellt wurde. |

### subflow_subscriptions

Der Abo-Stamm von SubFlow-Billing. Zwei Pläne: 2W (Lieferung alle zwei Wochen, CHF 21.90) und 4W (alle vier Wochen, CHF 29.90).

- **Körnung (Grain):** eine Zeile pro Abonnement
- **Schlüssel:** PK `sub_id`; FK `sf_customer_id` → `subflow_customers`
- **Zeilen:** 16'141

| Spalte | Typ | Hinweis |
|---|---|---|
| `sub_id` | VARCHAR | Abo-ID (`SUB-####`). |
| `sf_customer_id` | VARCHAR | Abonnierender Kunde (SubFlow-Stamm). |
| `plan` | VARCHAR | Abrechnungs-/Lieferzyklus: `2W` oder `4W`. |
| `price_chf` | DOUBLE | Wiederkehrender Preis in CHF pro Lieferung. |
| `start_date` | DATE | Startdatum des Abos. |
| `cancelled_date` | DATE | Kündigungsdatum; leer, solange das Abo aktiv ist. |

### subflow_renewals

Der Abrechnungsexport für Erneuerungen von SubFlow-Billing. Jede BEZAHLTE Erneuerung löst den Webhook aus, der die Fulfillment-Bestellung in ShopCloud anlegt; die resultierende Bestell-ID wird hier nicht exportiert — und auch nirgendwo sonst.

- **Körnung (Grain):** eine Zeile pro Zyklus eines Abrechnungsversuchs für eine Erneuerung
- **Schlüssel:** PK `renewal_id`; FK `sub_id` → `subflow_subscriptions`
- **Zeilen:** 118'927

| Spalte | Typ | Hinweis |
|---|---|---|
| `renewal_id` | VARCHAR | Erneuerungs-ID (`REN-######`) — auch die Referenz, die PaySettle für Abo-Belastungen führt. |
| `sub_id` | VARCHAR | Abonnement, das erneuert wird. |
| `billing_ts` | DATE | Abrechnungsdatum dieser Erneuerung. |
| `amount_chf` | DOUBLE | Abgerechneter Betrag in CHF. |
| `status` | VARCHAR | `paid` · `failed` (Mahnprozess ausgeschöpft) · `retry_paid` (bezahlt nach Wiederholung). |

### erp_articles

Der fulfillment-relevante Artikelstamm von proMERA-ERP (Rösterei-Produkte; deutschsprachige Namen).

- **Körnung (Grain):** eine Zeile pro ERP-Artikel
- **Schlüssel:** PK `art_no`; keine Fremdschlüssel
- **Zeilen:** 14

| Spalte | Typ | Hinweis |
|---|---|---|
| `art_no` | VARCHAR | ERP-Artikelnummer. |
| `name` | VARCHAR | Artikelname (Deutsch). |
| `pack_size_g` | BIGINT | Packungsgrösse in Gramm. |

### erp_customers

Die Kundendatensätze von proMERA-ERP — geschrieben vom nächtlichen Import für D2C-Kunden (plus die Grosshandelskonten), mit Namen und Adresse genau so, wie der Import sie gespeichert hat. Werte, die Umlaute enthalten, können verstümmelt erscheinen (z. B. `Ã¤` wo `ä` gemeint war) — ein langjähriges Artefakt des Importpfads.

- **Körnung (Grain):** eine Zeile pro ERP-Kundendatensatz
- **Schlüssel:** PK `customer_no`; keine Fremdschlüssel
- **Zeilen:** 34'677

| Spalte | Typ | Hinweis |
|---|---|---|
| `customer_no` | VARCHAR | ERP-Kundennummer (`K-####`). |
| `name` | VARCHAR | Kundenname, wie im ERP gespeichert; Umlaute können verstümmelt sein. |
| `street` | VARCHAR | Strasse und Hausnummer; Umlaute können verstümmelt sein. |
| `city` | VARCHAR | Stadt; Umlaute können verstümmelt sein. |

### erp_orders

Der Bestellkopf-Export von proMERA-ERP: Alles, was das nächtliche Skript je geschrieben hat, so wie es ist. Die Abpackstation kommissioniert von diesen Bestellungen. Eine Nacht, die auf halbem Weg abgebrochen ist, wird am nächsten Morgen manuell neu gestartet, und der Export enthält alle Zeilen, die daraus resultierten, genau so, wie sie geschrieben wurden — `import_ts` zeichnet auf, wann das Skript jede Zeile geschrieben hat.

- **Körnung (Grain):** eine Zeile pro ERP-Bestellung (wie vom Import geschrieben)
- **Schlüssel:** PK `erp_order_no`; FK `customer_no` → `erp_customers`; ~FK `source_ref` → `shopcloud_orders` (per Konvention)
- **Zeilen:** 145'368

| Spalte | Typ | Hinweis |
|---|---|---|
| `erp_order_no` | VARCHAR | ERP-Bestellnummer (`EA-######`). |
| `source_ref` | VARCHAR | Referenz zur auslösenden Shop-Transaktion (`SC-…` oder `REN-…`), wenn der Import eine lieferte; sonst leer. |
| `customer_no` | VARCHAR | ERP-Kunde, auf den die Bestellung gebucht ist. |
| `order_date` | DATE | Bestelldatum, aus der Quelle übernommen. |
| `import_ts` | TIMESTAMP | Zeitstempel, wann das nächtliche Skript die Zeile geschrieben hat. |

### erp_order_items

Was die Abpackstation tatsächlich kommissioniert: Artikelzeilen, die durch die Bundle-Auflösung des Imports generiert wurden.

- **Körnung (Grain):** eine Zeile pro ERP-Bestellposition (Pick-Position)
- **Schlüssel:** PK `erp_order_no` + `pos`; FK `erp_order_no` → `erp_orders`; FK `art_no` → `erp_articles`
- **Zeilen:** 175'455

| Spalte | Typ | Hinweis |
|---|---|---|
| `erp_order_no` | VARCHAR | ERP-Bestellung, zu der diese Zeile gehört. |
| `pos` | BIGINT | Positionsnummer innerhalb der Bestellung. |
| `art_no` | VARCHAR | Zu kommissionierender ERP-Artikel. Wo der Import zum Importzeitpunkt kein Komponenten-Mapping für eine Webshop-SKU hatte, wurde der unübersetzte SKU-String eins-zu-eins durchgeschrieben — solche Werte lassen sich nicht mit `erp_articles` verbinden. |
| `qty` | BIGINT | Zu kommissionierende Menge. |

### paysettle_transactions

Die Zusammenführung aller täglichen Abrechnungsdateien aus dem Finanz-Postfach. Beträge sind mit Vorzeichen versehen (Rückerstattungen, Chargebacks und Gebühren negativ). Die Abrechnung ("Settlement") verzögert sich gegenüber der Transaktion um zwei bis fünf Geschäftstage — auch über Monatsgrenzen hinweg.

- **Körnung (Grain):** eine Zeile pro abgerechneter Transaktion
- **Schlüssel:** PK `txn_id`; ~FK `reference` → `shopcloud_orders` und → `subflow_renewals` (Freitext, per Konvention)
- **Zeilen:** 295'625

| Spalte | Typ | Hinweis |
|---|---|---|
| `txn_id` | VARCHAR | PaySettle Transaktions-ID (`TXN-########`). |
| `file_name` | VARCHAR | Ursprüngliche Abrechnungsdatei (`settlement_YYYYMMDD.csv`), aus der die Zeile stammt. |
| `txn_ts` | TIMESTAMP | Transaktions-Zeitstempel (Zahlungsereignis). |
| `settle_date` | TIMESTAMP | Datum, an dem das Geld auf dem Lucerna-Konto abgerechnet wurde — typischerweise zwei bis fünf Geschäftstage nach `txn_ts`. |
| `type` | VARCHAR | `charge` · `refund` · `chargeback` · `fee` (die Bearbeitungsgebühr von PaySettle). |
| `amount_chf` | DOUBLE | Betrag in CHF mit Vorzeichen. |
| `reference` | VARCHAR | Freitext-Referenz zum bezahlten Objekt: `SC-…` (Web-Bestellung) oder `REN-…` (Erneuerung). Das Format variiert, und ein kleiner Teil der Referenzen lässt sich nicht sauber auflösen. |

### agency_reports

Die monatlichen Leistungszahlen der drei Agenturen, vom Marketing aus PDF-/XLSX-Berichten in eine einzige Tabelle abgetippt. Alle Leistungszahlen sind die eigenen Zahlen der Agenturen, jede auf ihrer eigenen Attributionsbasis.

- **Körnung (Grain):** eine Zeile pro (Monat, Agentur)
- **Schlüssel:** PK `month` + `agency`; keine Fremdschlüssel
- **Zeilen:** 51

| Spalte | Typ | Hinweis |
|---|---|---|
| `month` | VARCHAR | Berichtsmonat (`YYYY-MM`). |
| `agency` | VARCHAR | `search` · `social` · `video_affiliate`. |
| `spend_chf` | DOUBLE | Media-Spend in CHF, gemäss der Agentur. |
| `reported_conversions` | BIGINT | Conversions, welche die Agentur ihrem Kanal zuschreibt. |
| `reported_attributed_revenue_chf` | DOUBLE | Umsatz, den die Agentur ihrem Kanal gemäss ihrem eigenen Attributionsfenster zuschreibt. Die Fenster der verschiedenen Agenturen überschneiden sich, sodass Umsätze, die von verschiedenen Agenturen für dieselbe Periode zugeordnet werden, nicht addierbar sind. |
| `attribution_basis` | VARCHAR | Die angegebene Attributionsbasis der Agentur (z. B. Last-Click, View-Through). |

### packing_error_log

Das Vorfallprotokoll des Abpack-Teams. Digital ab 1. Oktober Y0; davor ein Papierbogen, der nie digitalisiert wurde, sodass die exportierte Historie einfach dort beginnt. Vorfälle können beim Packen, beim Transporteur oder über den Kunden auftauchen.

- **Körnung (Grain):** eine Zeile pro entdecktem Fehlervorfall
- **Schlüssel:** PK `error_id`; ~FK `erp_order_no` → `erp_orders` (per Konvention; leer für Vorfälle ohne ERP-Bestellung)
- **Zeilen:** 4'406

| Spalte | Typ | Hinweis |
|---|---|---|
| `error_id` | VARCHAR | Vorfall-ID. |
| `error_date` | DATE | Datum, an dem der Fehler entdeckt wurde. |
| `erp_order_no` | VARCHAR | Betroffene ERP-Bestellung; leer für Vorfälle ohne eine solche (z. B. eine Lieferung, die existieren sollte, es aber nicht tut). |
| `category` | VARCHAR | Fehlerkategorie (fünf Standardkategorien, z. B. falscher Artikel kommissioniert, Adress-/Etikettenfehler). |
| `detected_by` | VARCHAR | Wer den Fehler entdeckt hat: `packing` · `carrier` · `customer`. |

### complaints

Beschwerde-Datensätze des Kundendienstes über alle Kanäle.

- **Körnung (Grain):** eine Zeile pro Kundenreklamation
- **Schlüssel:** PK `complaint_id`; ~FK `sc_order_id` → `shopcloud_orders` (per Konvention; nur ausgefüllt, wenn der Kunde eine Bestellung nennen konnte)
- **Zeilen:** 2'168

| Spalte | Typ | Hinweis |
|---|---|---|
| `complaint_id` | VARCHAR | Beschwerde-ID. |
| `received_date` | DATE | Datum des Beschwerdeeingangs. |
| `sc_order_id` | VARCHAR | Zugehörige Webshop-Bestellung, sofern der Kunde eine nennen konnte; sonst leer. |
| `channel` | VARCHAR | Wie die Beschwerde ankam (z. B. E-Mail, Telefon). |
| `category` | VARCHAR | Beschwerdekategorie. |

### manual_customer_map

Daniel Furrers persönliche Arbeitsdatei, welche die drei Kunden-ID-Schemata (`SF-…` ↔ `CUST-…` ↔ `K-…`) verknüpft, manuell gepflegt "seit etwa Februar Y0, weil etwas immer wieder nicht aufging". Best-Effort und teilweise, nicht massgeblich: Nicht jeder Kunde ist abgebildet, und ein Link ist nur so gut wie die angegebene Konfidenz.

- **Körnung (Grain):** eine Zeile pro verknüpftem Kunden (Best-Effort)
- **Schlüssel:** PK `sf_customer_id`; FK `sf_customer_id` → `subflow_customers`; ~FK `customer_id` → `shopcloud_customers`; ~FK `customer_no` → `erp_customers`
- **Zeilen:** 11'298

| Spalte | Typ | Hinweis |
|---|---|---|
| `sf_customer_id` | VARCHAR | SubFlow Kunde. |
| `customer_id` | VARCHAR | Passender ShopCloud-Kunde, laut Furrer. |
| `customer_no` | VARCHAR | Passender ERP-Kunde, laut Furrer. |
| `confidence` | VARCHAR | Furrers eigenes Vertrauen in die Verknüpfung (`high` · `medium` · `low`). |

### winter_otif_weekly

P. Winters wöchentlicher Bericht zur Lieferperformance im Grosshandel, institutionalisiert mit dem Stabilisierungsprogramm vom Januar Y1. Er kommt im Controlling als E-Mail-Anhang an und ist NICHT Teil des Sandbox-Export-Zips; die Sandbox führt ihn als eigene Tabelle (`winter_otif_weekly`), da er später in die Analyse einfliessen wird.

- **Körnung (Grain):** eine Zeile pro Kalenderwoche (Start am Montag)
- **Schlüssel:** PK `week_start`; keine Fremdschlüssel
- **Zeilen:** 16

| Spalte | Typ | Hinweis |
|---|---|---|
| `week_start` | DATE | Montag der Lieferwoche. |
| `deliveries` | BIGINT | Grosshandelslieferungen, die in dieser Woche fällig waren. |
| `otif_deliveries` | BIGINT | Lieferungen, die pünktlich und vollständig ausgeführt wurden. |
| `otif_pct` | DOUBLE | OTIF-Anteil in Prozent. |

## Schnittstellen-Katalog

Zehn dokumentierte Schnittstellen — eine pro Pfeil im Systemlandschafts-Diagramm, in derselben Reihenfolge.

### 1 · ShopCloud → proMERA-ERP — "Nächtliches Import-Skript"

- **Was bewegt sich:** die `placed`-Bestellungen des Tages, kopiert in `erp_orders` / `erp_order_items`; auf dem Weg dorthin werden Webshop-SKUs über die Bundle-Komponentenliste in ERP-Artikel übersetzt, und D2C-Kundendatensätze werden in den ERP-Kundenstamm geschrieben.
- **Mechanismus & Rhythmus:** von einem Freelancer erstellter Batch-Job, läuft jede Nacht.
- **Wie dokumentiert:** "funktioniert meistens", so das Team. Eine fehlgeschlagene Nacht wird am nächsten Morgen manuell neu gestartet; eine Nacht, die teilweise fehlschlug und dann von vorne neu gestartet wurde, kann die vor dem Absturz importierten Bestellungen ein zweites Mal schreiben. Umlaute in Namen und Adressen können auf diesem Weg verstümmelt ankommen. Eine Webshop-SKU ohne Komponenten-Mapping kann nicht übersetzt werden und wird 1:1 durchgeschrieben. Das Skript wurde am 15. Februar Y1 idempotent gemacht, mit täglichem Import-Monitoring.

### 2 · SubFlow-Billing → ShopCloud — "Erneuerung → Bestell-Webhook"

- **Was bewegt sich:** Für jede erfolgreich abgerechnete Erneuerung wird eine Subscription-Channel-Bestellung in ShopCloud angelegt, sodass Erneuerungen das Fulfillment wie jede andere Bestellung erreichen.
- **Mechanismus & Rhythmus:** Webhook; wird einmal pro bezahlter Erneuerung ausgelöst, im 2- oder 4-Wochen-Rhythmus des Abonnements.
- **Wie dokumentiert:** Die Verknüpfung zwischen Erneuerung und Bestellung ist nicht Teil eines Exports — weder dem von SubFlow noch von ShopCloud. An dieser Schnittstelle haben Kunden für eine Erneuerung zwei Boxen erhalten, und andere gar nichts, während die Systeme glaubten, dass eine Lieferung stattgefunden habe; die Schnittstelle war Teil der Integrationsarbeiten im Februar Y1.

### 3 · proMERA-ERP → Abpackstation — "Picklisten"

- **Was bewegt sich:** Gedruckte Picklisten der Artikelpositionen (`erp_order_items`), welche das Picken, Packen und Versenden steuern.
- **Mechanismus & Rhythmus:** Aus den ERP-Bestellungen für den Fulfillment-Tag ausgedruckt.
- **Wie dokumentiert:** Die Station kommissioniert, was auf der ERP-Bestellung steht — was auch immer der Import geschrieben hat, erreicht die Packlinie unverändert, und Zeilen, die der Import nicht übersetzen konnte, mussten direkt auf der Station von Hand geklärt werden.

### 4 · ShopCloud → PaySettle — "Web-Checkout-Zahlungen"

- **Was bewegt sich:** Belastungen von Karten/Wallets für Web-Bestellungen sowie deren Erstattungen und Chargebacks.
- **Mechanismus & Rhythmus:** pro Transaktion, beim Checkout.
- **Wie dokumentiert:** PaySettle-Transaktionen führen die Bestellreferenz (`SC-…`) in einem Freitextfeld mit; das Format variiert.

### 5 · SubFlow-Billing → PaySettle — "Wiederkehrende Abrechnungen"

- **Was bewegt sich:** Geplante Erneuerungsbelastungen sowie deren Erstattungen und Chargebacks.
- **Mechanismus & Rhythmus:** pro Abrechnungslauf im Rhythmus jedes Abos; fehlgeschlagene Abbuchungen werden gemäss dem Mahnprozess von SubFlow wiederholt.
- **Wie dokumentiert:** PaySettle-Transaktionen referenzieren die Erneuerung (`REN-…`), niemals eine ShopCloud-Bestellung.

### 6 · PaySettle → Finanz-Postfach — "Tägliche Abrechnungsdateien"

- **Was bewegt sich:** Alle abgerechneten Transaktionen — Belastungen, Erstattungen, Chargebacks und Gebühren.
- **Mechanismus & Rhythmus:** eine CSV-Datei pro Abrechnungstag (`settlement_YYYYMMDD.csv`) in ein gemeinsames Postfach, manuell im Finanzwesen verarbeitet; der Export bewahrt den Namen der Quelldatei für jede Zeile.
- **Wie dokumentiert:** Das Settlement verzögert sich gegenüber der Zahlung um zwei bis fünf Geschäftstage und überschreitet dabei Monatsgrenzen. Der manuelle Postfachprozess geriet unter dem Spitzenvolumen im Dezember Y0 ins Hintertreffen; der Rückstand wurde während Q1 Y1 wieder abgebaut.

### 7 · Agentur-Dashboards (3) → Marketing — "Monatliche Performance-Berichte"

- **Was bewegt sich:** Ausgaben, Conversions und zugeordneter Umsatz pro Agentur (Search, Social, Video/Affiliate).
- **Mechanismus & Rhythmus:** monatliche PDF/XLSX Self-Reports; das Marketing tippt die Zahlen in eine einzige Tabelle ab. Kein API-Zugriff.
- **Wie dokumentiert:** Alle Zahlen stammen von den Agenturen selbst; die Attributionsbasis ist das, was das Dashboard der jeweiligen Agentur verwendet, und die Zeitfenster überschneiden sich — Zahlen, die von verschiedenen Agenturen derselben Periode zugeschrieben werden, können nicht addiert werden.

### 8 · Abpackstation → Controlling — "Abpack-Fehlerprotokoll"

- **Was bewegt sich:** Eine Zeile pro entdecktem Fehlervorfall — Kategorie, Datum, Entdecker und die betroffene ERP-Bestellung, sofern eine vorliegt.
- **Mechanismus & Rhythmus:** Fortlaufendes Vorfallprotokoll, geführt vom Abpackteam; digital ab 1. Oktober Y0.
- **Wie dokumentiert:** Vor Oktober Y0 bestand das Protokoll aus einem Papierbogen, der nie digitalisiert wurde — die exportierte Historie beginnt daher erst dort. Das Protokoll zeichnet nur entdeckte Fehler auf, und die Entdeckung kann auch nachgelagert stattfinden, beim Transporteur oder über den Kunden.

### 9 · D. Furrer (Controlling) → Controlling — "Kunden-Mapping-Datei"

- **Was bewegt sich:** Eine manuell gepflegte Arbeitsdatei, welche die drei Kunden-ID-Schemata (`SF-…` ↔ `CUST-…` ↔ `K-…`) verknüpft, inklusive Furrers eigener Einschätzung der Zuverlässigkeit (Konfidenz) für jede Verbindung.
- **Mechanismus & Rhythmus:** Eine persönliche Excel-Datei, geführt "seit etwa Februar Y0, weil etwas immer wieder nicht aufging"; aktualisiert nach Bedarf für seine Abstimmungsarbeiten.
- **Wie dokumentiert:** Best-Effort, nicht massgeblich — die Abdeckung ist nur partiell und jede Verbindung ist nur so gut wie die dafür angegebene Konfidenz.

### 10 · Sales B2B (P. Winter) → Controlling — "Wöchentlicher OTIF-Bericht (E-Mail)"

- **Was bewegt sich:** Wöchentliche Lieferperformance für den Grosshandel — fällige Lieferungen, pünktliche und vollständige Lieferungen sowie der OTIF-Prozentsatz.
- **Mechanismus & Rhythmus:** Wöchentlicher E-Mail-Anhang, institutionalisiert nach dem Stabilisierungsprogramm vom Januar Y1.
- **Wie dokumentiert:** Dieser Bericht ist NICHT Teil des Sandbox-Export-Zips — er kommt im Controlling-Postfach als Winters Anhang an. Die Sandbox führt ihn als eigene Tabelle (`winter_otif_weekly`), weil er später in die Analyse einfliessen wird.
