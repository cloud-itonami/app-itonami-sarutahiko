export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sarutahiko" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sarutahiko-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sarutahikoheavytruckmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSarutahiko" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sarutahiko Heavy Truck Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Sarutahiko heavy-truck manufacturing orchestrator, governing end-to-end production from frame fabrication through final marriage and VIN attestation across modular manufacturing cells" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "sarutahikoHeavyTruckManufacturingToRepositoryAnchor",
    "fromObject": "VehicleOrder",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "sarutahikoHeavyTruckManufacturingToCanonicalParent",
    "fromObject": "VehicleOrder",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/sarutahiko-heavy-truck-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VehicleOrder": "entityId",
  "VehicleUnit": "entityId",
  "ProductionCell": "entityId",
  "QualityAttestation": "entityId",
  "EmissionsAuditRecord": "entityId",
  "VinAttestationBinder": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-frame-fabrication": {
    "objectType": "VehicleUnit",
    "primaryKey": "entityId"
  },
  "sign-stage-attestation": {
    "objectType": "QualityAttestation",
    "primaryKey": "entityId"
  },
  "conduct-emissions-audit": {
    "objectType": "EmissionsAuditRecord",
    "primaryKey": "entityId"
  },
  "release-vehicle-unit": {
    "objectType": "VehicleUnit",
    "primaryKey": "entityId"
  },
  "bind-vin-attestation": {
    "objectType": "VinAttestationBinder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
