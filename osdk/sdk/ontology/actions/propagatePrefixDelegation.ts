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
    delegationDepth: {
      displayName: 'DelegationDepth';
      multiplicity: false;
      nullable: false;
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
    holderOrganization: {
      displayName: 'HolderOrganization';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDelegationActive: {
      displayName: 'IsDelegationActive';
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
    prefixCidr: {
      displayName: 'PrefixCidr';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    propagatedAt: {
      displayName: 'PropagatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
  };

  /**
   * Propagates a prefix delegation chain from RIR through NIR to the end holder.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly delegationDepth: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holderOrganization: ActionParam.PrimitiveType<'string'>;

    readonly isDelegationActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly prefixCidr: ActionParam.PrimitiveType<'string'>;

    readonly propagatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propagates a prefix delegation chain from RIR through NIR to the end holder.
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
 * Propagates a prefix delegation chain from RIR through NIR to the end holder.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} delegationDepth
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} holderOrganization
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelegationActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} prefixCidr
 * @param {ActionParam.PrimitiveType<"timestamp">} [propagatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface propagatePrefixDelegation extends ActionDefinition<propagatePrefixDelegation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'propagatePrefixDelegation';
    description: 'Propagates a prefix delegation chain from RIR through NIR to the end holder.';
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
