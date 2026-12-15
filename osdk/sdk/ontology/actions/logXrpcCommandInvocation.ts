import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logXrpcCommandInvocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commandName: {
      displayName: 'CommandName';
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
    durationMs: {
      displayName: 'DurationMs';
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
    invokedAt: {
      displayName: 'InvokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    succeeded: {
      displayName: 'Succeeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetCollection: {
      displayName: 'TargetCollection';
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
   * Record metadata about an XRPC command invocation including duration and outcome.
   */
  export interface Params {
    readonly commandName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly succeeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetCollection: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record metadata about an XRPC command invocation including duration and outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logXrpcCommandInvocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logXrpcCommandInvocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record metadata about an XRPC command invocation including duration and outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commandName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationMs]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} invokedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [succeeded]
 * @param {ActionParam.PrimitiveType<"string">} targetCollection
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logXrpcCommandInvocation extends ActionDefinition<logXrpcCommandInvocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logXrpcCommandInvocation';
    description: 'Record metadata about an XRPC command invocation including duration and outcome.';
    displayName: 'Log XRPC Command Invocation';
    modifiedEntities: {
      IpRegistryCommand: {
        created: true;
        modified: false;
      };
    };
    parameters: logXrpcCommandInvocation.ParamsDefinition;
    rid: 'ri.action.log-xrpc-command-invocation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-xrpc-command-invocation';

    signatures: logXrpcCommandInvocation.Signatures;
  };
  apiName: 'logXrpcCommandInvocation';
  type: 'action';
  unsanitizedApiName: 'log-xrpc-command-invocation';
  osdkMetadata: typeof $osdkMetadata;
}

export const logXrpcCommandInvocation: logXrpcCommandInvocation = {
  apiName: 'logXrpcCommandInvocation',
  type: 'action',
  unsanitizedApiName: 'log-xrpc-command-invocation',
  osdkMetadata: $osdkMetadata,
};
