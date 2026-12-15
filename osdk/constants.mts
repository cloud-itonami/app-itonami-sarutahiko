export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sarutahiko" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sarutahiko-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sarutahikoheavytruckmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSarutahiko" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sarutahiko Heavy Truck Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the end-to-end heavy-truck production pipeline from frame fabrication through VIN attestation, tracking each vehicle through its manufacturing cells and quality gates." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ProductionCell": "entityId",
  "VehicleUnit": "entityId",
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
  "bind-vin-attestation": {
    "objectType": "VinAttestationBinder",
    "primaryKey": "entityId"
  },
  "release-vehicle-unit": {
    "objectType": "VehicleUnit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
