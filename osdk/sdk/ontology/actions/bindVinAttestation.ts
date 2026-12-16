import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bindVinAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    binderDigest: {
      displayName: 'BinderDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    boundVin: {
      displayName: 'BoundVin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSettlementReady: {
      displayName: 'IsSettlementReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sealedAt: {
      displayName: 'SealedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalAttestations: {
      displayName: 'TotalAttestations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Aggregates all QualityAttestations for a VehicleUnit into a VinAttestationBinder, computing the binder digest and checking settlement readiness.
   */
  export interface Params {
    readonly binderDigest: ActionParam.PrimitiveType<'string'>;

    readonly boundVin: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSettlementReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sealedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalAttestations: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates all QualityAttestations for a VehicleUnit into a VinAttestationBinder, computing the binder digest and checking settlement readiness.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bindVinAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bindVinAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates all QualityAttestations for a VehicleUnit into a VinAttestationBinder, computing the binder digest and checking settlement readiness.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} binderDigest
 * @param {ActionParam.PrimitiveType<"string">} boundVin
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSettlementReady]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sealedAt]
 * @param {ActionParam.PrimitiveType<"integer">} totalAttestations
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bindVinAttestation extends ActionDefinition<bindVinAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bindVinAttestation';
    description: 'Aggregates all QualityAttestations for a VehicleUnit into a VinAttestationBinder, computing the binder digest and checking settlement readiness.';
    displayName: 'Bind VIN Attestation';
    modifiedEntities: {
      VinAttestationBinder: {
        created: true;
        modified: false;
      };
    };
    parameters: bindVinAttestation.ParamsDefinition;
    rid: 'ri.action.bind-vin-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'bind-vin-attestation';

    signatures: bindVinAttestation.Signatures;
  };
  apiName: 'bindVinAttestation';
  type: 'action';
  unsanitizedApiName: 'bind-vin-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const bindVinAttestation: bindVinAttestation = {
  apiName: 'bindVinAttestation',
  type: 'action',
  unsanitizedApiName: 'bind-vin-attestation',
  osdkMetadata: $osdkMetadata,
};
