import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAsnAuthority {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    asnNumber: {
      displayName: 'AsnNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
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
    orgName: {
      displayName: 'OrgName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    peerCount: {
      displayName: 'PeerCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    rirRegion: {
      displayName: 'RirRegion';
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
   * Verify an ASN's authority chain against RIR delegated statistics and mark as verified.
   */
  export interface Params {
    readonly asnNumber: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastWrittenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orgName: ActionParam.PrimitiveType<'string'>;

    readonly peerCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly rirRegion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify an ASN's authority chain against RIR delegated statistics and mark as verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAsnAuthority.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAsnAuthority.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify an ASN's authority chain against RIR delegated statistics and mark as verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} asnNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastWrittenAt]
 * @param {ActionParam.PrimitiveType<"string">} orgName
 * @param {ActionParam.PrimitiveType<"integer">} [peerCount]
 * @param {ActionParam.PrimitiveType<"string">} rirRegion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAsnAuthority extends ActionDefinition<verifyAsnAuthority.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAsnAuthority';
    description: "Verify an ASN's authority chain against RIR delegated statistics and mark as verified.";
    displayName: 'Verify ASN Authority';
    modifiedEntities: {
      AutonomousSystemNumber: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAsnAuthority.ParamsDefinition;
    rid: 'ri.action.verify-asn-authority';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-asn-authority';

    signatures: verifyAsnAuthority.Signatures;
  };
  apiName: 'verifyAsnAuthority';
  type: 'action';
  unsanitizedApiName: 'verify-asn-authority';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAsnAuthority: verifyAsnAuthority = {
  apiName: 'verifyAsnAuthority',
  type: 'action',
  unsanitizedApiName: 'verify-asn-authority',
  osdkMetadata: $osdkMetadata,
};
