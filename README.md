# Lucerna Coffee AG — raw data branch

This branch carries the **raw CSV bundle** (`data/raw/`, dataset v1.1 — 17 files +
manifest, canonical generator lineage) for the lecture's ETL exercises. It exists so
pipelines can ingest the bundle with a real `git clone` (shallow, `--branch data`),
exactly as the Kestra master-solution flow `master-solution-git-ingest` does.

The data is synthetic. Every anomaly in it is a documented, seeded defect — see the
case study on the `main` branch. License: CC BY-NC-SA 4.0, as the rest of the repo.
