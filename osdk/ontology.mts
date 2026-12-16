import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVehicleOrder = defineObject({
  apiName: "VehicleOrder",
  displayName: "Vehicle Order",
  pluralDisplayName: "Vehicle Orders",
  description: "A customer order for a Class-8 heavy truck specifying configuration, drive layout, and delivery window.",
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
    isLocked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleUnit = defineObject({
  apiName: "VehicleUnit",
  displayName: "Vehicle Unit",
  pluralDisplayName: "Vehicle Units",
  description: "A physical heavy truck in production, tracked from frame fabrication through final marriage and road test.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vin: str(),
    currentCell: str(),
    productionStage: str(),
    frameSerial: str(),
    powertrainLotId: str(),
    cabSerial: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionCell = defineObject({
  apiName: "ProductionCell",
  displayName: "Production Cell",
  pluralDisplayName: "Production Cells",
  description: "A modular manufacturing cell (frame fabrication, powertrain assembly, cab body forming, electrical integration, paint finishing, final marriage, quality road test, emissions audit)",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellCode: str(),
    displayName: str(),
    capacityPerShift: int(),
    currentThroughput: int(),
    isActive: bool(),
    lastMaintenanceTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityAttestation = defineObject({
  apiName: "QualityAttestation",
  displayName: "Quality Attestation",
  pluralDisplayName: "Quality Attestations",
  description: "A signed quality attestation record for a specific production stage, binding the attestation digest to the vehicle unit and cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationType: str(),
    signedBy: str(),
    signedAt: ts(),
    isEgressPermitted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionsAuditRecord = defineObject({
  apiName: "EmissionsAuditRecord",
  displayName: "Emissions Audit Record",
  pluralDisplayName: "Emissions Audit Records",
  description: "An emissions audit record capturing regulatory compliance measurements for a vehicle unit prior to release.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noxEmission: dbl(),
    pmEmission: dbl(),
    fuelConsumption: dbl(),
    auditResult: str(),
    auditedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVinAttestationBinder = defineObject({
  apiName: "VinAttestationBinder",
  displayName: "VIN Attestation Binder",
  pluralDisplayName: "VIN Attestation Binders",
  description: "The final binder record that aggregates all stage attestations and binds them to a VIN for regulatory submission and settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundVin: str(),
    totalAttestations: int(),
    binderDigest: str(),
    isSettlementReady: bool(),
    sealedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "sourceOrder",
      displayName: "sourceOrder",
      pluralDisplayName: "sourceOrder",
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
      apiName: "productionCells",
      displayName: "productionCells",
      pluralDisplayName: "productionCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionCell,
    metadata: {
      apiName: "processedUnits",
      displayName: "processedUnits",
      pluralDisplayName: "processedUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttestedByQuality = defineLink({
  apiName: "attestedByQuality",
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
      apiName: "attestedUnit",
      displayName: "attestedUnit",
      pluralDisplayName: "attestedUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditedForEmissions = defineLink({
  apiName: "auditedForEmissions",
  one: {
    object: objVehicleUnit,
    metadata: {
      apiName: "emissionsAuditRecords",
      displayName: "emissionsAuditRecords",
      pluralDisplayName: "emissionsAuditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionsAuditRecord,
    metadata: {
      apiName: "auditedUnit",
      displayName: "auditedUnit",
      pluralDisplayName: "auditedUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBinderAggregatesAttestations = defineLink({
  apiName: "binderAggregatesAttestations",
  one: {
    object: objQualityAttestation,
    metadata: {
      apiName: "vinAttestationBinders",
      displayName: "vinAttestationBinders",
      pluralDisplayName: "vinAttestationBinders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVinAttestationBinder,
    metadata: {
      apiName: "aggregatedAttestation",
      displayName: "aggregatedAttestation",
      pluralDisplayName: "aggregatedAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sarutahikoHeavyTruckManufacturingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sarutahikoHeavyTruckManufacturingGovernedRecords",
      displayName: "sarutahikoHeavyTruckManufacturingGovernedRecords",
      pluralDisplayName: "sarutahikoHeavyTruckManufacturingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleOrder,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sarutahikoHeavyTruckManufacturingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sarutahikoHeavyTruckManufacturingDomainItems",
      displayName: "sarutahikoHeavyTruckManufacturingDomainItems",
      pluralDisplayName: "sarutahikoHeavyTruckManufacturingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleOrder,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateFrameFabrication = defineCreateObjectAction({
  objectType: objVehicleUnit,
  apiName: "initiate-frame-fabrication",
  displayName: "Initiate Frame Fabrication",
  description: "Creates a new VehicleUnit from a locked VehicleOrder, assigns a VIN, and transitions the unit into the frame fabrication cell.",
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
  description: "Creates and signs a QualityAttestation for a given production stage, computing the validation digest and binding it to the attesting authority DID.",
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
  description: "Records NOx, PM, and fuel consumption measurements for a VehicleUnit and determines pass/fail against regulatory thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noxEmission: reqDbl(),
    pmEmission: reqDbl(),
    fuelConsumption: reqDbl(),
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
  description: "Marks a VehicleUnit as road-test-passed and ready for final settlement, transitioning its production stage to released.",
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

export const actionBindVinAttestation = defineCreateObjectAction({
  objectType: objVinAttestationBinder,
  apiName: "bind-vin-attestation",
  displayName: "Bind VIN Attestation",
  description: "Aggregates all QualityAttestations for a VehicleUnit into a VinAttestationBinder, computing the binder digest and checking settlement readiness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundVin: reqStr(),
    totalAttestations: reqInt(),
    binderDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
