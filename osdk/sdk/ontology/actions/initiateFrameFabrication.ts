import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateFrameFabrication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cabSerial: {
      displayName: 'CabSerial';
      multiplicity: false;
      nullable: true;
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
    currentCell: {
      displayName: 'CurrentCell';
      multiplicity: false;
      nullable: false;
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
    frameSerial: {
      displayName: 'FrameSerial';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    powertrainLotId: {
      displayName: 'PowertrainLotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productionStage: {
      displayName: 'ProductionStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    vin: {
      displayName: 'Vin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new VehicleUnit from a locked VehicleOrder, assigns a VIN, and transitions the unit into the frame fabrication cell.
   */
  export interface Params {
    readonly cabSerial?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentCell: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameSerial?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly powertrainLotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly productionStage: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vin: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new VehicleUnit from a locked VehicleOrder, assigns a VIN, and transitions the unit into the frame fabrication cell.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateFrameFabrication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateFrameFabrication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new VehicleUnit from a locked VehicleOrder, assigns a VIN, and transitions the unit into the frame fabrication cell.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cabSerial]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentCell
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [frameSerial]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [powertrainLotId]
 * @param {ActionParam.PrimitiveType<"string">} productionStage
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vin
 */
export interface initiateFrameFabrication extends ActionDefinition<initiateFrameFabrication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateFrameFabrication';
    description: 'Creates a new VehicleUnit from a locked VehicleOrder, assigns a VIN, and transitions the unit into the frame fabrication cell.';
    displayName: 'Initiate Frame Fabrication';
    modifiedEntities: {
      VehicleUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateFrameFabrication.ParamsDefinition;
    rid: 'ri.action.initiate-frame-fabrication';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-frame-fabrication';

    signatures: initiateFrameFabrication.Signatures;
  };
  apiName: 'initiateFrameFabrication';
  type: 'action';
  unsanitizedApiName: 'initiate-frame-fabrication';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateFrameFabrication: initiateFrameFabrication = {
  apiName: 'initiateFrameFabrication',
  type: 'action',
  unsanitizedApiName: 'initiate-frame-fabrication',
  osdkMetadata: $osdkMetadata,
};
