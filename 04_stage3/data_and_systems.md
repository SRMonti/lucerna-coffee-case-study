# Data & systems — the Lucerna Coffee AG sandbox

*Data landscape & export documentation. Period: November 2024 – March 2026 (17 months of
D2C operation). As of April 2026 — the export the CFO's BI sandbox received.*

> "One export per source system, exactly as the systems produced it. Nothing has been
> cleaned, *so that we can finally see what is actually there.*" — A. Keller, CFO

This page shows the **intended design** of the systems that feed the sandbox and of the export
itself: how the source systems connect, and how the exported tables relate. It is the reference
map for the tasks — the two diagrams below are ordinary Mermaid, rendered by GitHub directly.

## System landscape and data flows (as of April 2026)

Solid boxes are source-system exports; dashed boxes are people / manual channels. Every arrow is
a documented interface.

```mermaid
flowchart LR
  n_shopcloud["<b>ShopCloud</b><br/><i>Webshop platform (SaaS)</i>"]:::system
  n_promera_erp["<b>proMERA-ERP</b><br/><i>ERP (on-premise)</i>"]:::system
  n_subflow_billing["<b>SubFlow-Billing</b><br/><i>Subscription / recurring billing (SaaS)</i>"]:::system
  n_packing_floor["Packing floor"]:::actor
  n_paysettle["<b>PaySettle</b><br/><i>Payment service provider</i>"]:::system
  n_finance_mailbox["Finance mailbox"]:::actor
  n_agency_dashboards_3["Agency dashboards (3)"]:::actor
  n_marketing["Marketing"]:::actor
  n_controlling["Controlling"]:::actor
  n_d_furrer_controlling["D. Furrer (Controlling)"]:::actor
  n_sales_b2b_p_winter["Sales B2B (P. Winter)"]:::actor

  n_shopcloud -->|"Nightly import script"| n_promera_erp
  n_subflow_billing -->|"Renewal → order webhook"| n_shopcloud
  n_promera_erp -->|"Pick lists"| n_packing_floor
  n_shopcloud -->|"Web checkout payments"| n_paysettle
  n_subflow_billing -->|"Recurring billing"| n_paysettle
  n_paysettle -->|"Daily settlement files"| n_finance_mailbox
  n_agency_dashboards_3 -->|"Monthly performance reports"| n_marketing
  n_packing_floor -->|"Packing error log"| n_controlling
  n_d_furrer_controlling -->|"Customer mapping file"| n_controlling
  n_sales_b2b_p_winter -->|"Weekly OTIF report (e-mail)"| n_controlling

  classDef system fill:#eff4ff,stroke:#2563eb,stroke-width:1.5px,color:#1f2937;
  classDef actor fill:#fafafa,stroke:#52525b,stroke-width:1.3px,stroke-dasharray:4 3,color:#1f2937;
```

## ER model of the sandbox export (intended design)

Each entity is an exported table; attributes show type and key role. Solid relationships (`--`)
are exported key relations; dashed relationships (`..`) are references by convention — free-text
or best-effort links (`~FK`) that are not guaranteed to resolve.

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

*Note: e-mail is the only customer attribute shared across ShopCloud, SubFlow-Billing, and the ERP.*

## Table catalog

Eighteen tables — one per exported object, plus Winter's e-mailed OTIF series (flagged in its
own section below) — in the order of the ER model above. Row counts are those of the April
2026 export. Under **Keys**, PK marks the primary key, FK an exported key
relation, and ~FK a reference by convention — a free-text or best-effort link that is not
guaranteed to resolve (the dashed relationships in the diagram).

### shopcloud_customers

ShopCloud's customer master export: every webshop account ever registered, whether or not it
ever ordered.

- **Grain:** one row per webshop customer account
- **Keys:** PK `customer_id`; no foreign keys
- **Rows:** 49,083

| Column | Type | Note |
|---|---|---|
| `customer_id` | VARCHAR | ShopCloud customer ID (`CUST-#####`). |
| `email` | VARCHAR | Account e-mail address, as entered by the customer at registration. The only attribute shared with the other customer masters; spellings vary in the wild (letter case, stray whitespace, `+alias` addresses), so e-mail matches across systems are best-effort. |
| `created_at` | DATE | Date the account was created. |
| `country` | VARCHAR | Customer country (D2C ships CH only). |

### shopcloud_orders

ShopCloud's order header export. Since the 2025 order-model consolidation, ShopCloud holds
EVERY order: web checkout orders and the orders SubFlow-Billing creates for paid subscription
renewals — `order_channel` tells them apart.

- **Grain:** one row per order (all channels, all statuses)
- **Keys:** PK `sc_order_id`; FK `customer_id` → `shopcloud_customers`
- **Rows:** 172,115

| Column | Type | Note |
|---|---|---|
| `sc_order_id` | VARCHAR | ShopCloud order ID (`SC-######`). |
| `customer_id` | VARCHAR | Ordering customer (ShopCloud account). |
| `order_ts` | TIMESTAMP | Order timestamp (when the order was placed in the shop). |
| `order_channel` | VARCHAR | `web` = checkout order · `subscription` = order created by SubFlow-Billing for a paid renewal. |
| `status` | VARCHAR | `placed` = confirmed for fulfilment · `payment_failed` · `cancelled` · `test` (internal). Only `placed` orders proceed to fulfilment; the other statuses remain in the export. |
| `gross_amount_chf` | DOUBLE | Gross order value in CHF at order time — before refunds, and present for non-shipped statuses too. |

### shopcloud_order_items

Order lines as sold in the shop. Lines carry webshop SKUs — a bundle appears as ONE line here,
while the ERP works in component articles.

- **Grain:** one row per order line
- **Keys:** PK `sc_order_id` + `line_no`; FK `sc_order_id` → `shopcloud_orders`; FK `webshop_sku` → `webshop_skus`
- **Rows:** 194,906

| Column | Type | Note |
|---|---|---|
| `sc_order_id` | VARCHAR | Order this line belongs to. |
| `line_no` | BIGINT | Line number within the order. |
| `webshop_sku` | VARCHAR | Webshop SKU as sold (products and bundles). |
| `qty` | BIGINT | Quantity ordered. |
| `unit_price_chf` | DOUBLE | Unit price in CHF as charged in the shop. |

### webshop_skus

The shop's sales catalogue. Bundles are marketing articles that physically consist of ERP
articles.

- **Grain:** one row per webshop SKU
- **Keys:** PK `webshop_sku`; no foreign keys
- **Rows:** 18

| Column | Type | Note |
|---|---|---|
| `webshop_sku` | VARCHAR | Webshop SKU code (`WS-…`). |
| `name` | VARCHAR | Product name as shown in the shop. |
| `is_bundle` | BOOLEAN | `true` = bundle/set that must be exploded into ERP articles for fulfilment. |

### webshop_bundle_components

The translation table the nightly import uses to explode bundles into ERP article lines.
Maintained by hand; component rows exist only where they were set up when a bundle went live,
and the list has historically lagged bundle launches — gaps were possible before the new-SKU
go-live checklist took effect (in force from 1 February 2026, part of the January 2026
stabilisation programme). A bundle without
component rows here cannot be translated at import time.

- **Grain:** one row per (bundle, component article)
- **Keys:** PK `webshop_sku` + `art_no`; FK `webshop_sku` → `webshop_skus`; FK `art_no` → `erp_articles`
- **Rows:** 11

| Column | Type | Note |
|---|---|---|
| `webshop_sku` | VARCHAR | Bundle SKU in the webshop. |
| `art_no` | VARCHAR | ERP article that is part of the bundle. |
| `qty` | BIGINT | Component quantity per one bundle. |

### subflow_customers

SubFlow-Billing's own customer master — there is no shared key with ShopCloud or the ERP;
e-mail is the only common attribute.

- **Grain:** one row per SubFlow customer
- **Keys:** PK `sf_customer_id`; no foreign keys
- **Rows:** 16,141

| Column | Type | Note |
|---|---|---|
| `sf_customer_id` | VARCHAR | SubFlow customer ID (`SF-#####`). |
| `email` | VARCHAR | Customer e-mail address as registered in SubFlow — subject to the same spelling variation as any hand-entered address. |
| `created_at` | DATE | Date the SubFlow customer record was created. |

### subflow_subscriptions

SubFlow-Billing's subscription master. Two plans: 2W (delivery every two weeks, CHF 21.90)
and 4W (every four weeks, CHF 29.90).

- **Grain:** one row per subscription
- **Keys:** PK `sub_id`; FK `sf_customer_id` → `subflow_customers`
- **Rows:** 16,141

| Column | Type | Note |
|---|---|---|
| `sub_id` | VARCHAR | Subscription ID (`SUB-####`). |
| `sf_customer_id` | VARCHAR | Subscribing customer (SubFlow master). |
| `plan` | VARCHAR | Billing/delivery cadence: `2W` or `4W`. |
| `price_chf` | DOUBLE | Recurring price in CHF per delivery. |
| `start_date` | DATE | Subscription start date. |
| `cancelled_date` | DATE | Cancellation date; empty while the subscription is active. |

### subflow_renewals

SubFlow-Billing's renewal billing export. Each PAID renewal triggers the webhook that creates
the fulfilment order in ShopCloud; the resulting order ID is not exported here — nor anywhere
else.

- **Grain:** one row per renewal billing attempt cycle
- **Keys:** PK `renewal_id`; FK `sub_id` → `subflow_subscriptions`
- **Rows:** 118,927

| Column | Type | Note |
|---|---|---|
| `renewal_id` | VARCHAR | Renewal ID (`REN-######`) — also the reference PaySettle carries for subscription charges. |
| `sub_id` | VARCHAR | Subscription being renewed. |
| `billing_ts` | DATE | Billing date of this renewal. |
| `amount_chf` | DOUBLE | Billed amount in CHF. |
| `status` | VARCHAR | `paid` · `failed` (dunning exhausted) · `retry_paid` (paid after retry). |

### erp_articles

proMERA-ERP's fulfilment-relevant article master (roastery products; German-language names).

- **Grain:** one row per ERP article
- **Keys:** PK `art_no`; no foreign keys
- **Rows:** 14

| Column | Type | Note |
|---|---|---|
| `art_no` | VARCHAR | ERP article number. |
| `name` | VARCHAR | Article name (German). |
| `pack_size_g` | BIGINT | Pack size in grams. |

### erp_customers

proMERA-ERP's customer records — written by the nightly import for D2C customers (plus the
wholesale accounts), with name and address exactly as the import stored them. Values containing
umlauts may appear garbled (e.g. `Ã¤` where `ä` was meant) — a long-standing artefact of the
import path.

- **Grain:** one row per ERP customer record
- **Keys:** PK `customer_no`; no foreign keys
- **Rows:** 34,677

| Column | Type | Note |
|---|---|---|
| `customer_no` | VARCHAR | ERP customer number (`K-####`). |
| `name` | VARCHAR | Customer name as stored in the ERP; umlauts may be garbled. |
| `street` | VARCHAR | Street and house number; umlauts may be garbled. |
| `city` | VARCHAR | City; umlauts may be garbled. |

### erp_orders

proMERA-ERP's order header export: everything the nightly script ever wrote, as-is. The packing
floor picks from these orders. A night that failed part-way is re-run manually the next
morning, and the export contains whatever rows resulted, exactly as written — `import_ts`
records when the script wrote each row.

- **Grain:** one row per ERP order (as written by the import)
- **Keys:** PK `erp_order_no`; FK `customer_no` → `erp_customers`; ~FK `source_ref` → `shopcloud_orders` (by convention)
- **Rows:** 145,368

| Column | Type | Note |
|---|---|---|
| `erp_order_no` | VARCHAR | ERP order number (`EA-######`). |
| `source_ref` | VARCHAR | Reference to the originating shop transaction (`SC-…` or `REN-…`) when the import provided one; empty otherwise. |
| `customer_no` | VARCHAR | ERP customer the order is booked to. |
| `order_date` | DATE | Order date carried over from the source. |
| `import_ts` | TIMESTAMP | Timestamp when the nightly script wrote the row. |

### erp_order_items

What the packing floor actually picks: article lines produced by the import's bundle explosion.

- **Grain:** one row per ERP order line (pick position)
- **Keys:** PK `erp_order_no` + `pos`; FK `erp_order_no` → `erp_orders`; FK `art_no` → `erp_articles`
- **Rows:** 175,455

| Column | Type | Note |
|---|---|---|
| `erp_order_no` | VARCHAR | ERP order this line belongs to. |
| `pos` | BIGINT | Position number within the order. |
| `art_no` | VARCHAR | ERP article to pick. Where the import had no component mapping for a webshop SKU at import time, the untranslated SKU string was written through — such values do not join to `erp_articles`. |
| `qty` | BIGINT | Quantity to pick. |

### paysettle_transactions

The concatenation of all daily settlement files from the Finance mailbox. Amounts are signed
(refunds, chargebacks and fees negative). Settlement lags the transaction by two to five
business days — including across month boundaries.

- **Grain:** one row per settlement transaction
- **Keys:** PK `txn_id`; ~FK `reference` → `shopcloud_orders` and → `subflow_renewals` (free text, by convention)
- **Rows:** 295,625

| Column | Type | Note |
|---|---|---|
| `txn_id` | VARCHAR | PaySettle transaction ID (`TXN-########`). |
| `file_name` | VARCHAR | Source settlement file (`settlement_YYYYMMDD.csv`) the row came from. |
| `txn_ts` | TIMESTAMP | Transaction timestamp (payment event). |
| `settle_date` | TIMESTAMP | Date the money settled to the Lucerna account — typically two to five business days after `txn_ts`. |
| `type` | VARCHAR | `charge` · `refund` · `chargeback` · `fee` (PaySettle's processing fee). |
| `amount_chf` | DOUBLE | Signed amount in CHF. |
| `reference` | VARCHAR | Free-text reference to the paid object: `SC-…` (web order) or `REN-…` (renewal). The format varies, and a small share of references does not resolve cleanly. |

### agency_reports

The three agencies' monthly performance figures, re-typed by Marketing from PDF/XLSX reports
into one table. All performance figures are the agencies' own numbers, each on its own
attribution basis.

- **Grain:** one row per (month, agency)
- **Keys:** PK `month` + `agency`; no foreign keys
- **Rows:** 51

| Column | Type | Note |
|---|---|---|
| `month` | VARCHAR | Reporting month (`YYYY-MM`). |
| `agency` | VARCHAR | `search` · `social` · `video_affiliate`. |
| `spend_chf` | DOUBLE | Media spend in CHF, per the agency. |
| `reported_conversions` | BIGINT | Conversions the agency attributes to its channel. |
| `reported_attributed_revenue_chf` | DOUBLE | Revenue the agency attributes to its channel, per its own attribution window. Windows overlap across agencies, so figures attributed by different agencies to the same period are not additive. |
| `attribution_basis` | VARCHAR | The agency's stated attribution basis (e.g. last-click, view-through). |

### packing_error_log

The packing team's incident log. Digital from 1 October 2025; before that a paper sheet that
was never digitised, so the exported history simply starts there. Incidents can surface at
packing, at the carrier, or via the customer.

- **Grain:** one row per detected error incident
- **Keys:** PK `error_id`; ~FK `erp_order_no` → `erp_orders` (by convention; empty for incidents without an ERP order)
- **Rows:** 4,406

| Column | Type | Note |
|---|---|---|
| `error_id` | VARCHAR | Incident ID. |
| `error_date` | DATE | Date the error was detected. |
| `erp_order_no` | VARCHAR | Affected ERP order; empty for incidents without one (e.g. a shipment that should exist but does not). |
| `category` | VARCHAR | Error category (five standard categories, e.g. wrong item picked, address/label error). |
| `detected_by` | VARCHAR | Who detected it: `packing` · `carrier` · `customer`. |

### complaints

Customer-service complaint records across channels.

- **Grain:** one row per customer complaint
- **Keys:** PK `complaint_id`; ~FK `sc_order_id` → `shopcloud_orders` (by convention; filled only when the customer could name an order)
- **Rows:** 2,168

| Column | Type | Note |
|---|---|---|
| `complaint_id` | VARCHAR | Complaint ID. |
| `received_date` | DATE | Date the complaint was received. |
| `sc_order_id` | VARCHAR | Related webshop order, when the customer could name one; empty otherwise. |
| `channel` | VARCHAR | How the complaint arrived (e.g. email, phone). |
| `category` | VARCHAR | Complaint category. |

### manual_customer_map

Daniel Furrer's personal working file linking the three customer ID schemes, maintained by hand
"since about February 2025, because something kept not adding up". Best-effort and partial, not
authoritative: not every customer is mapped, and a link is only as good as the stated
confidence.

- **Grain:** one row per mapped customer (best-effort)
- **Keys:** PK `sf_customer_id`; FK `sf_customer_id` → `subflow_customers`; ~FK `customer_id` → `shopcloud_customers`; ~FK `customer_no` → `erp_customers`
- **Rows:** 11,298

| Column | Type | Note |
|---|---|---|
| `sf_customer_id` | VARCHAR | SubFlow customer. |
| `customer_id` | VARCHAR | Matching ShopCloud customer, per Furrer. |
| `customer_no` | VARCHAR | Matching ERP customer, per Furrer. |
| `confidence` | VARCHAR | Furrer's own confidence in the link (`high` · `medium` · `low`). |

### winter_otif_weekly

P. Winter's weekly wholesale delivery-performance report, institutionalised with the
January 2026 stabilisation programme. It arrives in Controlling as an e-mail attachment and is
NOT part of the sandbox export zip; the sandbox carries it as a table of its own because it
will join the analysis later.

- **Grain:** one row per calendar week (Monday start)
- **Keys:** PK `week_start`; no foreign keys
- **Rows:** 16

| Column | Type | Note |
|---|---|---|
| `week_start` | DATE | Monday of the delivery week. |
| `deliveries` | BIGINT | Wholesale deliveries due that week. |
| `otif_deliveries` | BIGINT | Deliveries made on time, in full. |
| `otif_pct` | DOUBLE | OTIF share in percent. |

## Interface catalog

Ten documented interfaces — one per arrow in the system-landscape diagram, in the same order.

### 1 · ShopCloud → proMERA-ERP — "Nightly import script"

- **What moves:** the day's `placed` orders, copied into `erp_orders` / `erp_order_items`; on the way, webshop SKUs are translated into ERP articles via the bundle component list, and D2C customer records are written to the ERP customer master.
- **Mechanism & cadence:** freelancer-built batch job, runs every night.
- **As documented:** "mostly works", per the team. A failed night is re-run manually the next morning; a night that failed part-way and was then re-run from the beginning can write the orders imported before the crash a second time. Umlauts in names and addresses can arrive garbled on this path. A webshop SKU with no component mapping cannot be translated and is written through as-is. The script was made idempotent, with daily import monitoring, on 15 February 2026.

### 2 · SubFlow-Billing → ShopCloud — "Renewal → order webhook"

- **What moves:** for each successfully billed renewal, a subscription-channel order is created in ShopCloud, so renewals reach fulfilment like any other order.
- **Mechanism & cadence:** webhook; fires once per paid renewal, on the subscription's 2- or 4-weekly schedule.
- **As documented:** the link between renewal and order is not part of any export — neither SubFlow's nor ShopCloud's. At this boundary, customers have received two boxes for one renewal, and others nothing while the systems believed a shipment had happened; the boundary was part of the February 2026 integration work.

### 3 · proMERA-ERP → Packing floor — "Pick lists"

- **What moves:** printed pick lists of article positions (`erp_order_items`) that drive picking, packing and shipping.
- **Mechanism & cadence:** printed from ERP orders for each fulfilment day.
- **As documented:** the floor picks what the ERP order says — whatever the import wrote reaches the floor as written, and lines the import could not translate had to be resolved by hand on the floor.

### 4 · ShopCloud → PaySettle — "Web checkout payments"

- **What moves:** card/wallet charges for web orders, and their refunds and chargebacks.
- **Mechanism & cadence:** per transaction, at checkout.
- **As documented:** PaySettle transactions carry the order reference (`SC-…`) in a free-text field; the format varies.

### 5 · SubFlow-Billing → PaySettle — "Recurring billing"

- **What moves:** scheduled renewal charges, and their refunds and chargebacks.
- **Mechanism & cadence:** per billing run on each subscription's schedule; failed charges retry per SubFlow's dunning process.
- **As documented:** PaySettle transactions reference the renewal (`REN-…`), never a ShopCloud order.

### 6 · PaySettle → Finance mailbox — "Daily settlement files"

- **What moves:** all settled transactions — charges, refunds, chargebacks and fees.
- **Mechanism & cadence:** one CSV per settlement day (`settlement_YYYYMMDD.csv`) into a shared mailbox, processed by hand in Finance; the export preserves each row's source file name.
- **As documented:** settlement lags the payment by two to five business days, crossing month boundaries. The manual mailbox process fell behind under the December 2025 peak; the queue was worked down again during Q1 2026.

### 7 · Agency dashboards (3) → Marketing — "Monthly performance reports"

- **What moves:** spend, conversions and attributed revenue per agency (search, social, video/affiliate).
- **Mechanism & cadence:** monthly PDF/XLSX self-reports; Marketing re-types the figures into one table. No API access.
- **As documented:** all figures are the agencies' own; the attribution basis is whatever each agency's dashboard uses, and the windows overlap — figures attributed by different agencies to the same period are not additive.

### 8 · Packing floor → Controlling — "Packing error log"

- **What moves:** one row per detected error incident — category, date, detector, and the affected ERP order where there is one.
- **Mechanism & cadence:** continuous incident log kept by the packing team; digital from 1 October 2025.
- **As documented:** before October 2025 the log was a paper sheet that was never digitised — the exported history simply starts there. The log records detected errors only, and detection may happen downstream, at the carrier or via the customer.

### 9 · D. Furrer (Controlling) → Controlling — "Customer mapping file"

- **What moves:** a hand-maintained working file linking the three customer ID schemes (`SF-…` ↔ `CUST-…` ↔ `K-…`), with Furrer's own confidence per link.
- **Mechanism & cadence:** one personal Excel file, kept "since about February 2025, because something kept not adding up"; updated as his reconciliation work requires.
- **As documented:** best-effort, not authoritative — coverage is partial and each link is only as good as its stated confidence.

### 10 · Sales B2B (P. Winter) → Controlling — "Weekly OTIF report (e-mail)"

- **What moves:** weekly wholesale delivery performance — deliveries due, deliveries made on time and in full, and the OTIF percentage.
- **Mechanism & cadence:** weekly e-mail attachment, institutionalised after the January 2026 stabilisation programme.
- **As documented:** this report is NOT part of the sandbox export zip — it arrives in the Controlling mailbox as Winter's attachment. The sandbox carries it as a table of its own (`winter_otif_weekly`) because it will join the analysis later.
