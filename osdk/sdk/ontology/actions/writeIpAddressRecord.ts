import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace writeIpAddressRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    abuseScore: {
      displayName: 'AbuseScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    geoCountryCode: {
      displayName: 'GeoCountryCode';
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
    ipAddress: {
      displayName: 'IpAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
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
    prefixLength: {
      displayName: 'PrefixLength';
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
   * Write or update an IP address record to the PDS substrate via the XRPC write path.
   */
  export interface Params {
    readonly abuseScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geoCountryCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipAddress: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastWrittenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly prefixLength: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Write or update an IP address record to the PDS substrate via the XRPC write path.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: writeIpAddressRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<writeIpAddressRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Write or update an IP address record to the PDS substrate via the XRPC write path.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [abuseScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} geoCountryCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ipAddress
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastWrittenAt]
 * @param {ActionParam.PrimitiveType<"integer">} prefixLength
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface writeIpAddressRecord extends ActionDefinition<writeIpAddressRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'writeIpAddressRecord';
    description: 'Write or update an IP address record to the PDS substrate via the XRPC write path.';
    displayName: 'Write IP Address Record';
    modifiedEntities: {
      IpAddressRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: writeIpAddressRecord.ParamsDefinition;
    rid: 'ri.action.write-ip-address-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'write-ip-address-record';

    signatures: writeIpAddressRecord.Signatures;
  };
  apiName: 'writeIpAddressRecord';
  type: 'action';
  unsanitizedApiName: 'write-ip-address-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const writeIpAddressRecord: writeIpAddressRecord = {
  apiName: 'writeIpAddressRecord',
  type: 'action',
  unsanitizedApiName: 'write-ip-address-record',
  osdkMetadata: $osdkMetadata,
};
