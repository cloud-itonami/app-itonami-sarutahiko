import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signStageAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationType: {
      displayName: 'AttestationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectNotes: {
      displayName: 'DefectNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    passResult: {
      displayName: 'PassResult';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signedBy: {
      displayName: 'SignedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records a signed quality attestation for a manufacturing stage, validating pass/fail and defect notes.
   */
  export interface Params {
    readonly attestationType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passResult?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly signedBy: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a signed quality attestation for a manufacturing stage, validating pass/fail and defect notes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signStageAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signStageAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a signed quality attestation for a manufacturing stage, validating pass/fail and defect notes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [defectNotes]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [passResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} signedAt
 * @param {ActionParam.PrimitiveType<"string">} signedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signStageAttestation extends ActionDefinition<signStageAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signStageAttestation';
    description: 'Records a signed quality attestation for a manufacturing stage, validating pass/fail and defect notes.';
    displayName: 'Sign Stage Attestation';
    modifiedEntities: {
      QualityAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: signStageAttestation.ParamsDefinition;
    rid: 'ri.action.sign-stage-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-stage-attestation';

    signatures: signStageAttestation.Signatures;
  };
  apiName: 'signStageAttestation';
  type: 'action';
  unsanitizedApiName: 'sign-stage-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const signStageAttestation: signStageAttestation = {
  apiName: 'signStageAttestation',
  type: 'action',
  unsanitizedApiName: 'sign-stage-attestation',
  osdkMetadata: $osdkMetadata,
};
