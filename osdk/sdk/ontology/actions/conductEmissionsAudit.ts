import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductEmissionsAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditedAt: {
      displayName: 'AuditedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    auditResult: {
      displayName: 'AuditResult';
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
    noxEmissionLevel: {
      displayName: 'NoxEmissionLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pmEmissionLevel: {
      displayName: 'PmEmissionLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Logs NOx and PM emission measurements and records the overall audit result for a vehicle unit.
   */
  export interface Params {
    readonly auditedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly auditResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly noxEmissionLevel: ActionParam.PrimitiveType<'double'>;

    readonly pmEmissionLevel: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs NOx and PM emission measurements and records the overall audit result for a vehicle unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductEmissionsAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductEmissionsAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs NOx and PM emission measurements and records the overall audit result for a vehicle unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditedAt]
 * @param {ActionParam.PrimitiveType<"string">} auditResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} noxEmissionLevel
 * @param {ActionParam.PrimitiveType<"double">} pmEmissionLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductEmissionsAudit extends ActionDefinition<conductEmissionsAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductEmissionsAudit';
    description: 'Logs NOx and PM emission measurements and records the overall audit result for a vehicle unit.';
    displayName: 'Conduct Emissions Audit';
    modifiedEntities: {
      EmissionsAuditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: conductEmissionsAudit.ParamsDefinition;
    rid: 'ri.action.conduct-emissions-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-emissions-audit';

    signatures: conductEmissionsAudit.Signatures;
  };
  apiName: 'conductEmissionsAudit';
  type: 'action';
  unsanitizedApiName: 'conduct-emissions-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductEmissionsAudit: conductEmissionsAudit = {
  apiName: 'conductEmissionsAudit',
  type: 'action',
  unsanitizedApiName: 'conduct-emissions-audit',
  osdkMetadata: $osdkMetadata,
};
