<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sarutahiko — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sarutahiko-v1`
- **Display Name**: Sarutahiko Heavy Truck Manufacturing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sarutahikoHeavyTruckManufacturingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sarutahikoHeavyTruckManufacturingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VehicleOrder` (PK: `entityId`) — A customer order for a Class-8 heavy truck specifying configuration, drive layout, and delivery window.
- `VehicleUnit` (PK: `entityId`) — A physical heavy truck in production, tracked from frame fabrication through final marriage and road test.
- `ProductionCell` (PK: `entityId`) — A modular manufacturing cell (frame fabrication, powertrain assembly, cab body forming, electrical integration, paint finishing, final marriage, quality road test, emissions audit)
- `QualityAttestation` (PK: `entityId`) — A signed quality attestation record for a specific production stage, binding the attestation digest to the vehicle unit and cell.
- `EmissionsAuditRecord` (PK: `entityId`) — An emissions audit record capturing regulatory compliance measurements for a vehicle unit prior to release.
- `VinAttestationBinder` (PK: `entityId`) — The final binder record that aggregates all stage attestations and binds them to a VIN for regulatory submission and settlement.
