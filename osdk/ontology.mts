import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ipaddress under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIpAddressRecord = defineObject({
  apiName: "IpAddressRecord",
  displayName: "IP Address Record",
  pluralDisplayName: "IP Address Records",
  description: "A single IP address entry in the registry, written to the PDS substrate with authority-chain provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ipAddress: str(),
    prefixLength: int(),
    geoCountryCode: str(),
    abuseScore: dbl(),
    lastWrittenAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAutonomousSystemNumber = defineObject({
  apiName: "AutonomousSystemNumber",
  displayName: "Autonomous System Number",
  pluralDisplayName: "Autonomous System Numbers",
  description: "An Autonomous System Number (ASN) entry in the registry with peering and routing authority chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    asnNumber: int(),
    orgName: str(),
    rirRegion: str(),
    peerCount: int(),
    lastWrittenAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrefixAllocation = defineObject({
  apiName: "PrefixAllocation",
  displayName: "Prefix Allocation",
  pluralDisplayName: "Prefix Allocations",
  description: "An IP prefix allocation record linking RIR delegated blocks to downstream providers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    prefixCidr: str(),
    allocatedTo: str(),
    rirAuthority: str(),
    delegationDepth: int(),
    lastWrittenAt: ts(),
    isDelegated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPeeringSession = defineObject({
  apiName: "PeeringSession",
  displayName: "Peering Session",
  pluralDisplayName: "Peering Sessions",
  description: "A peering relationship between two autonomous systems, tracked via peeringRirRegistry analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    peerAsnA: int(),
    peerAsnB: int(),
    peeringType: str(),
    exchangePoint: str(),
    lastWrittenAt: ts(),
    isSettled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScanRegistryEntry = defineObject({
  apiName: "ScanRegistryEntry",
  displayName: "Scan Registry Entry",
  pluralDisplayName: "Scan Registry Entrys",
  description: "An entry from scan registry analysis tracking which IPs are actively observed in network scans.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scannedIp: str(),
    scanSource: str(),
    openPortCount: int(),
    firstSeenAt: ts(),
    lastWrittenAt: ts(),
    isFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIpRegistryCommand = defineObject({
  apiName: "IpRegistryCommand",
  displayName: "Registry Command",
  pluralDisplayName: "Registry Commands",
  description: "A record of one of the 37 XRPC commands executed against the PDS write path, tracking invocation metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commandName: str(),
    targetCollection: str(),
    invokedAt: ts(),
    durationMs: int(),
    succeeded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsIpAddress = defineLink({
  apiName: "containsIpAddress",
  one: {
    object: objPrefixAllocation,
    metadata: {
      apiName: "ipAddressRecords",
      displayName: "ipAddressRecords",
      pluralDisplayName: "ipAddressRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpAddressRecord,
    metadata: {
      apiName: "parentPrefix",
      displayName: "parentPrefix",
      pluralDisplayName: "parentPrefix",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignedToAsn = defineLink({
  apiName: "assignedToAsn",
  one: {
    object: objIpAddressRecord,
    metadata: {
      apiName: "assignedAsns",
      displayName: "assignedAsns",
      pluralDisplayName: "assignedAsns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutonomousSystemNumber,
    metadata: {
      apiName: "ipAddressRecords",
      displayName: "ipAddressRecords",
      pluralDisplayName: "ipAddressRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPeersWithAsn = defineLink({
  apiName: "peersWithAsn",
  one: {
    object: objAutonomousSystemNumber,
    metadata: {
      apiName: "peeringSessions",
      displayName: "peeringSessions",
      pluralDisplayName: "peeringSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeeringSession,
    metadata: {
      apiName: "peerAsn",
      displayName: "peerAsn",
      pluralDisplayName: "peerAsn",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservesScanEntry = defineLink({
  apiName: "observesScanEntry",
  one: {
    object: objIpAddressRecord,
    metadata: {
      apiName: "scanEntries",
      displayName: "scanEntries",
      pluralDisplayName: "scanEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanRegistryEntry,
    metadata: {
      apiName: "observedIp",
      displayName: "observedIp",
      pluralDisplayName: "observedIp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionWriteIpAddressRecord = defineCreateObjectAction({
  objectType: objIpAddressRecord,
  apiName: "write-ip-address-record",
  displayName: "Write IP Address Record",
  description: "Write or update an IP address record to the PDS substrate via the XRPC write path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ipAddress: reqStr(),
    prefixLength: reqInt(),
    geoCountryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAsnAuthority = defineCreateObjectAction({
  objectType: objAutonomousSystemNumber,
  apiName: "verify-asn-authority",
  displayName: "Verify ASN Authority",
  description: "Verify an ASN's authority chain against RIR delegated statistics and mark as verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    asnNumber: reqInt(),
    orgName: reqStr(),
    rirRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPropagatePrefixDelegation = defineCreateObjectAction({
  objectType: objPrefixAllocation,
  apiName: "propagate-prefix-delegation",
  displayName: "Propagate Prefix Delegation",
  description: "Propagate a prefix delegation from a parent prefix to a child prefix in the authority chain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    prefixCidr: reqStr(),
    allocatedTo: reqStr(),
    rirAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagScanRegistryEntry = defineCreateObjectAction({
  objectType: objScanRegistryEntry,
  apiName: "flag-scan-registry-entry",
  displayName: "Flag Scan Registry Entry",
  description: "Flag a scan registry entry for manual review based on abuse analysis results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scannedIp: reqStr(),
    scanSource: reqStr(),
    openPortCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogXrpcCommandInvocation = defineCreateObjectAction({
  objectType: objIpRegistryCommand,
  apiName: "log-xrpc-command-invocation",
  displayName: "Log XRPC Command Invocation",
  description: "Record metadata about an XRPC command invocation including duration and outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandName: reqStr(),
    targetCollection: reqStr(),
    invokedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
