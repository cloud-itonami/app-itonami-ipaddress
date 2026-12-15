import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagScanRegistryEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    firstSeenAt: {
      displayName: 'FirstSeenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFlagged: {
      displayName: 'IsFlagged';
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
    openPortCount: {
      displayName: 'OpenPortCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scannedIp: {
      displayName: 'ScannedIp';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scanSource: {
      displayName: 'ScanSource';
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
   * Flag a scan registry entry for manual review based on abuse analysis results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSeenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastWrittenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly openPortCount: ActionParam.PrimitiveType<'integer'>;

    readonly scannedIp: ActionParam.PrimitiveType<'string'>;

    readonly scanSource: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a scan registry entry for manual review based on abuse analysis results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagScanRegistryEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagScanRegistryEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a scan registry entry for manual review based on abuse analysis results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [firstSeenAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlagged]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastWrittenAt]
 * @param {ActionParam.PrimitiveType<"integer">} openPortCount
 * @param {ActionParam.PrimitiveType<"string">} scannedIp
 * @param {ActionParam.PrimitiveType<"string">} scanSource
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagScanRegistryEntry extends ActionDefinition<flagScanRegistryEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagScanRegistryEntry';
    description: 'Flag a scan registry entry for manual review based on abuse analysis results.';
    displayName: 'Flag Scan Registry Entry';
    modifiedEntities: {
      ScanRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagScanRegistryEntry.ParamsDefinition;
    rid: 'ri.action.flag-scan-registry-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-scan-registry-entry';

    signatures: flagScanRegistryEntry.Signatures;
  };
  apiName: 'flagScanRegistryEntry';
  type: 'action';
  unsanitizedApiName: 'flag-scan-registry-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagScanRegistryEntry: flagScanRegistryEntry = {
  apiName: 'flagScanRegistryEntry',
  type: 'action',
  unsanitizedApiName: 'flag-scan-registry-entry',
  osdkMetadata: $osdkMetadata,
};
