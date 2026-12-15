import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace propagatePrefixDelegation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedTo: {
      displayName: 'AllocatedTo';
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
    delegationDepth: {
      displayName: 'DelegationDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isDelegated: {
      displayName: 'IsDelegated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastWrittenAt: {
      displayName: 'LastWrittenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    prefixCidr: {
      displayName: 'PrefixCidr';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rirAuthority: {
      displayName: 'RirAuthority';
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
   * Propagate a prefix delegation from a parent prefix to a child prefix in the authority chain.
   */
  export interface Params {
    readonly allocatedTo: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly delegationDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelegated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastWrittenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly prefixCidr: ActionParam.PrimitiveType<'string'>;

    readonly rirAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propagate a prefix delegation from a parent prefix to a child prefix in the authority chain.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: propagatePrefixDelegation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<propagatePrefixDelegation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propagate a prefix delegation from a parent prefix to a child prefix in the authority chain.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allocatedTo
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [delegationDepth]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelegated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastWrittenAt]
 * @param {ActionParam.PrimitiveType<"string">} prefixCidr
 * @param {ActionParam.PrimitiveType<"string">} rirAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface propagatePrefixDelegation extends ActionDefinition<propagatePrefixDelegation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'propagatePrefixDelegation';
    description: 'Propagate a prefix delegation from a parent prefix to a child prefix in the authority chain.';
    displayName: 'Propagate Prefix Delegation';
    modifiedEntities: {
      PrefixAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: propagatePrefixDelegation.ParamsDefinition;
    rid: 'ri.action.propagate-prefix-delegation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propagate-prefix-delegation';

    signatures: propagatePrefixDelegation.Signatures;
  };
  apiName: 'propagatePrefixDelegation';
  type: 'action';
  unsanitizedApiName: 'propagate-prefix-delegation';
  osdkMetadata: typeof $osdkMetadata;
}

export const propagatePrefixDelegation: propagatePrefixDelegation = {
  apiName: 'propagatePrefixDelegation',
  type: 'action',
  unsanitizedApiName: 'propagate-prefix-delegation',
  osdkMetadata: $osdkMetadata,
};
