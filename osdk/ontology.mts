import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-sarutahiko under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVehicleOrder = defineObject({
  apiName: "VehicleOrder",
  displayName: "Vehicle Order",
  pluralDisplayName: "Vehicle Orders",
  description: "A customer order for a heavy truck specifying configuration, drive type, and delivery requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    gvwrClass: int(),
    driveConfiguration: str(),
    requestedDeliveryDate: ts(),
    orderStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionCell = defineObject({
  apiName: "ProductionCell",
  displayName: "Production Cell",
  pluralDisplayName: "Production Cells",
  description: "A manufacturing cell (frame fabrication, powertrain assembly, cab body forming, etc.) that processes vehicles at a defined stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellName: str(),
    cellSequence: int(),
    isActive: bool(),
    lastMaintenanceTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleUnit = defineObject({
  apiName: "VehicleUnit",
  displayName: "Vehicle Unit",
  pluralDisplayName: "Vehicle Units",
  description: "A physical heavy truck in production, tracked from frame fabrication through final VIN attestation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vin: str(),
    currentCell: str(),
    productionStage: str(),
    steelLotId: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityAttestation = defineObject({
  apiName: "QualityAttestation",
  displayName: "Quality Attestation",
  pluralDisplayName: "Quality Attestations",
  description: "A signed attestation record for a specific manufacturing stage (frame, electrical, emissions, paint, powertrain, marriage, road test).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationType: str(),
    signedBy: str(),
    signedAt: ts(),
    passResult: bool(),
    defectNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionsAuditRecord = defineObject({
  apiName: "EmissionsAuditRecord",
  displayName: "Emissions Audit Record",
  pluralDisplayName: "Emissions Audit Records",
  description: "An emissions compliance audit record for a vehicle unit, capturing regulatory test results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noxEmissionLevel: dbl(),
    pmEmissionLevel: dbl(),
    auditResult: str(),
    auditedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVinAttestationBinder = defineObject({
  apiName: "VinAttestationBinder",
  displayName: "VIN Attestation Binder",
  pluralDisplayName: "VIN Attestation Binders",
  description: "The final binder record that aggregates all stage attestations and issues the VIN for a completed vehicle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundVin: str(),
    totalAttestations: int(),
    boundAt: ts(),
    isReleased: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderedVehicleUnits = defineLink({
  apiName: "orderedVehicleUnits",
  one: {
    object: objVehicleOrder,
    metadata: {
      apiName: "vehicleUnits",
      displayName: "vehicleUnits",
      pluralDisplayName: "vehicleUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleUnit,
    metadata: {
      apiName: "parentOrder",
      displayName: "parentOrder",
      pluralDisplayName: "parentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessedByCell = defineLink({
  apiName: "processedByCell",
  one: {
    object: objVehicleUnit,
    metadata: {
      apiName: "cells",
      displayName: "cells",
      pluralDisplayName: "cells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionCell,
    metadata: {
      apiName: "vehicleUnits",
      displayName: "vehicleUnits",
      pluralDisplayName: "vehicleUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasQualityAttestations = defineLink({
  apiName: "hasQualityAttestations",
  one: {
    object: objVehicleUnit,
    metadata: {
      apiName: "qualityAttestations",
      displayName: "qualityAttestations",
      pluralDisplayName: "qualityAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityAttestation,
    metadata: {
      apiName: "vehicleUnit",
      displayName: "vehicleUnit",
      pluralDisplayName: "vehicleUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasEmissionsAudit = defineLink({
  apiName: "hasEmissionsAudit",
  one: {
    object: objVehicleUnit,
    metadata: {
      apiName: "emissionsAudits",
      displayName: "emissionsAudits",
      pluralDisplayName: "emissionsAudits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionsAuditRecord,
    metadata: {
      apiName: "vehicleUnit",
      displayName: "vehicleUnit",
      pluralDisplayName: "vehicleUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBoundByBinder = defineLink({
  apiName: "boundByBinder",
  one: {
    object: objVehicleUnit,
    metadata: {
      apiName: "binders",
      displayName: "binders",
      pluralDisplayName: "binders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVinAttestationBinder,
    metadata: {
      apiName: "vehicleUnits",
      displayName: "vehicleUnits",
      pluralDisplayName: "vehicleUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateFrameFabrication = defineCreateObjectAction({
  objectType: objVehicleUnit,
  apiName: "initiate-frame-fabrication",
  displayName: "Initiate Frame Fabrication",
  description: "Transitions a vehicle unit into the frame fabrication cell, consuming steel lot material and starting the production cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vin: reqStr(),
    currentCell: reqStr(),
    productionStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignStageAttestation = defineCreateObjectAction({
  objectType: objQualityAttestation,
  apiName: "sign-stage-attestation",
  displayName: "Sign Stage Attestation",
  description: "Records a signed quality attestation for a manufacturing stage, validating pass/fail and defect notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationType: reqStr(),
    signedBy: reqStr(),
    signedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductEmissionsAudit = defineCreateObjectAction({
  objectType: objEmissionsAuditRecord,
  apiName: "conduct-emissions-audit",
  displayName: "Conduct Emissions Audit",
  description: "Logs NOx and PM emission measurements and records the overall audit result for a vehicle unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noxEmissionLevel: reqDbl(),
    pmEmissionLevel: reqDbl(),
    auditResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBindVinAttestation = defineCreateObjectAction({
  objectType: objVinAttestationBinder,
  apiName: "bind-vin-attestation",
  displayName: "Bind VIN Attestation",
  description: "Aggregates all stage attestations for a vehicle unit and issues the final 17-character VIN.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundVin: reqStr(),
    totalAttestations: reqInt(),
    boundAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseVehicleUnit = defineCreateObjectAction({
  objectType: objVehicleUnit,
  apiName: "release-vehicle-unit",
  displayName: "Release Vehicle Unit",
  description: "Marks a completed vehicle unit as released for delivery, advancing its production stage to final.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vin: reqStr(),
    currentCell: reqStr(),
    productionStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
